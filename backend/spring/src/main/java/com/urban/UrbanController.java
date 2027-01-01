package com.urban;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.firebase.auth.FirebaseToken;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.sql.ResultSet;
import java.util.*;

@RestController
@RequestMapping("/api")
public class UrbanController {
    private final JdbcTemplate jdbc;
    private final FirebaseAuthService firebaseAuth;
    private final ObjectMapper mapper = new ObjectMapper();
    private final BCryptPasswordEncoder passwords = new BCryptPasswordEncoder();
    private static final double CENTER_LAT = 14.91;
    private static final double CENTER_LNG = 78.01;
    private static final double RADIUS_KM = 5.0;

    public UrbanController(JdbcTemplate jdbc, FirebaseAuthService firebaseAuth) {
        this.jdbc = jdbc;
        this.firebaseAuth = firebaseAuth;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        jdbc.queryForObject("SELECT 1", Integer.class);
        return Map.of("ok", true, "database", "connected");
    }

    @PostMapping("/auth/signup")
    public ResponseEntity<?> signup(@RequestBody Map<String, Object> body, HttpSession session) {
        String name = clean(body.get("name"));
        String email = clean(body.get("email")).toLowerCase(Locale.ROOT);
        String password = body.get("password") instanceof String value ? value : "";
        String role = clean(body.get("role"));
        if (name.length() < 2 || name.length() > 100) {
            return error(HttpStatus.BAD_REQUEST, "Enter your name (2–100 characters).");
        }
        if (email.length() > 254 || !email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
            return error(HttpStatus.BAD_REQUEST, "Enter a valid email address.");
        }
        if (password.length() < 8 || password.getBytes(StandardCharsets.UTF_8).length > 72) {
            return error(HttpStatus.BAD_REQUEST, "Use at least 8 characters, up to 72 bytes, for your password.");
        }
        if (!List.of("customer", "store", "rider").contains(role)) {
            return error(HttpStatus.BAD_REQUEST, "Choose a customer, store or rider account.");
        }
        String phone = "customer".equals(role) ? clean(body.get("phone")).replaceAll("[\\s()-]", "") : "";
        String vehicle = "rider".equals(role) ? clean(body.get("vehicle")) : null;
        String shopName = "store".equals(role) ? clean(body.get("shopName")) : "";
        if (!phone.isEmpty() && !phone.matches("[6-9][0-9]{9}")) {
            return error(HttpStatus.BAD_REQUEST, "Enter a 10-digit Indian mobile number, or leave this blank.");
        }
        if ("rider".equals(role) && (vehicle == null || vehicle.isEmpty() || vehicle.length() > 30)) {
            return error(HttpStatus.BAD_REQUEST, "Enter your vehicle number (up to 30 characters).");
        }
        if ("store".equals(role) && (shopName.isEmpty() || shopName.length() > 150)) {
            return error(HttpStatus.BAD_REQUEST, "Enter your shop name (up to 150 characters).");
        }
        Integer existingUsers = jdbc.queryForObject("SELECT COUNT(*) FROM users WHERE email=?", Integer.class, email);
        if (existingUsers == null) {
            return error(HttpStatus.INTERNAL_SERVER_ERROR, "Could not check account availability.");
        }
        if (existingUsers > 0) {
            return error(HttpStatus.CONFLICT, "An account with this email already exists. Log in instead.");
        }
        String storeId = null;
        if ("store".equals(role)) {
            storeId = "S" + UUID.randomUUID();
            jdbc.update("""
                INSERT INTO stores(id,name,lat,lng,prep_minutes,reliability,status,open)
                VALUES(?,?,?,?,15,0.8,'pending',TRUE)
                """, storeId, shopName, 14.914 + Math.random() * 0.01, 78.006 + Math.random() * 0.01);
        }
        String status = "rider".equals(role) ? "pending" : "active";
        jdbc.update("""
            INSERT INTO users(email,password_hash,name,role,status,store_id,vehicle,phone)
            VALUES(?,?,?,?,?,?,?,?)
            """, email, passwords.encode(password), name, role, status, storeId, vehicle,
            phone.isEmpty() ? null : phone);
        Long userId = jdbc.queryForObject("SELECT id FROM users WHERE email=?", Long.class, email);
        if (userId == null) {
            return error(HttpStatus.INTERNAL_SERVER_ERROR, "Could not load the created account.");
        }
        session.setAttribute("userId", userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("user", userPublic(userId)));
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody Map<String, Object> body, HttpSession session) {
        String email = clean(body.get("email")).toLowerCase(Locale.ROOT);
        String password = body.get("password") instanceof String value ? value : "";
        if (password.isEmpty() || password.getBytes(StandardCharsets.UTF_8).length > 72) {
            return error(HttpStatus.UNAUTHORIZED, "Email or password is incorrect.");
        }
        List<Map<String, Object>> rows = jdbc.queryForList(
            "SELECT id,password_hash FROM users WHERE email=?", email);
        if (rows.isEmpty()) return error(HttpStatus.UNAUTHORIZED, "Email or password is incorrect.");
        Map<String, Object> row = rows.get(0);
        String hash = String.valueOf(row.get("password_hash"));
        if (!hash.startsWith("$2") || !passwords.matches(password, hash)) {
            return error(HttpStatus.UNAUTHORIZED, "Email or password is incorrect.");
        }
        Long userId = ((Number) row.get("id")).longValue();
        session.setAttribute("userId", userId);
        return ResponseEntity.ok(Map.of("user", userPublic(userId)));
    }

    @PostMapping("/auth/google")
    public ResponseEntity<?> googleLogin(@RequestBody Map<String, Object> body, HttpSession session) {
        String idToken = body.get("idToken") instanceof String value ? value : "";
        if (idToken.isBlank()) {
            return error(HttpStatus.BAD_REQUEST, "A Google sign-in token is required.");
        }
        FirebaseToken decoded;
        try {
            decoded = firebaseAuth.verify(idToken);
        } catch (Exception ignored) {
            return error(HttpStatus.UNAUTHORIZED, "Google sign-in could not be verified.");
        }
        if (!Boolean.TRUE.equals(decoded.isEmailVerified()) || decoded.getEmail() == null) {
            return error(HttpStatus.UNAUTHORIZED, "A verified Google email address is required.");
        }
        String email = decoded.getEmail().trim().toLowerCase(Locale.ROOT);
        String name = decoded.getName() == null || decoded.getName().isBlank()
            ? email.split("@")[0]
            : decoded.getName().trim();
        List<Map<String, Object>> existing = jdbc.queryForList(
            "SELECT id,firebase_uid FROM users WHERE firebase_uid=? OR email=? LIMIT 1",
            decoded.getUid(), email
        );
        Long userId;
        if (existing.isEmpty()) {
            jdbc.update("""
                INSERT INTO users(email,password_hash,name,role,status,firebase_uid)
                VALUES(?,NULL,?,'customer','active',?)
                """, email, name, decoded.getUid());
            userId = jdbc.queryForObject("SELECT id FROM users WHERE email=?", Long.class, email);
        } else {
            Map<String, Object> row = existing.get(0);
            Object linkedUid = row.get("firebase_uid");
            if (linkedUid != null && !decoded.getUid().equals(String.valueOf(linkedUid))) {
                return error(HttpStatus.CONFLICT, "This Google account is already linked to another Urban account.");
            }
            userId = ((Number) row.get("id")).longValue();
            jdbc.update("""
                UPDATE users SET firebase_uid=?, name=CASE WHEN name IS NULL OR name='' THEN ? ELSE name END
                WHERE id=?
                """, decoded.getUid(), name, userId);
        }
        session.setAttribute("userId", userId);
        return ResponseEntity.ok(Map.of("user", userPublic(userId)));
    }

    @PostMapping("/auth/logout")
    public Map<String, Object> logout(HttpSession session) {
        session.invalidate();
        return Map.of("ok", true);
    }

    @GetMapping("/auth/me")
    public Map<String, Object> me(HttpSession session) {
        Map<String, Object> user = currentUser(session);
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("user", user);
        return response;
    }

    @GetMapping("/state")
    public Map<String, Object> state(HttpSession session) {
        Map<String, Object> user = currentUser(session);
        Long userId = user == null ? null : ((Number) user.get("id")).longValue();
        Map<String, Object> state = new LinkedHashMap<>();
        state.put("users", visibleUsers(user));
        state.put("stores", stores());
        state.put("products", products());
        state.put("inv", inventory());
        state.put("orders", visibleOrders(userId, user));
        state.put("seq", 1001);
        state.put("audit", List.of());
        state.put("cart", cart(userId));
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("user", user);
        response.put("state", state);
        return response;
    }

    @PostMapping("/cart")
    public Map<String, Object> updateCart(@RequestBody Map<String, Object> body, HttpSession session) {
        Map<String, Object> user = requireUser(session);
        Long userId = ((Number) user.get("id")).longValue();
        if (!"customer".equals(user.get("role"))) throw new ApiException(HttpStatus.FORBIDDEN, "Only customers can update carts.");
        Map<String, Integer> items = parseItems(body.get("items"));
        jdbc.update("INSERT INTO shopping_carts(user_id) VALUES(?) ON CONFLICT(user_id) DO UPDATE SET updated_at=NOW()", userId);
        jdbc.update("DELETE FROM shopping_cart_items WHERE user_id=?", userId);
        for (var entry : items.entrySet()) {
            if (entry.getValue() > 0) {
                jdbc.update("INSERT INTO shopping_cart_items(user_id,variant_id,quantity) VALUES(?,?,?)",
                    userId, entry.getKey(), entry.getValue());
            }
        }
        return Map.of("ok", true, "items", items);
    }

    @PostMapping("/orders")
    public Map<String, Object> placeOrder(@RequestBody Map<String, Object> body, HttpSession session) {
        Map<String, Object> user = requireUser(session);
        if (!"customer".equals(user.get("role"))) throw new ApiException(HttpStatus.FORBIDDEN, "Only customers can place orders.");
        Long userId = ((Number) user.get("id")).longValue();
        Map<String, Integer> items = parseItems(body.get("items"));
        if (items.isEmpty()) throw new ApiException(HttpStatus.BAD_REQUEST, "Your cart is empty.");

        Map<String, Object> selected = rankStore(items);
        if (selected == null) throw new ApiException(HttpStatus.BAD_REQUEST,
            "No single nearby store has everything in your cart.");
        String storeId = String.valueOf(selected.get("id"));
        BigDecimal total = (BigDecimal) selected.get("total");

        for (var entry : items.entrySet()) {
            jdbc.update("UPDATE inventory SET reserved=reserved+? WHERE store_id=? AND variant_id=?",
                entry.getValue(), storeId, entry.getKey());
        }
        String pickupCode = randomCode();
        String deliveryCode = randomCode();
        String itemsJson;
        try {
            itemsJson = mapper.writeValueAsString(items);
        } catch (Exception exception) {
            throw new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "Could not create order.");
        }
        jdbc.update("DELETE FROM shopping_cart_items WHERE user_id=?", userId);
        jdbc.update("""
            INSERT INTO shopping_carts(user_id) VALUES(?) ON CONFLICT(user_id) DO UPDATE SET updated_at=NOW()
            """, userId);
        Long orderId = jdbc.queryForObject("""
            INSERT INTO orders(customer_email,customer_user_id,store_id,status,items,total,pickup_code,delivery_code,history)
            VALUES(?,?,?,?,CAST(? AS jsonb),?,?,?,?::jsonb)
            RETURNING id
            """, Long.class, String.valueOf(user.get("email")), userId, storeId, "store_pending",
            itemsJson, total, pickupCode, deliveryCode, "[{\"to\":\"store_pending\",\"note\":\"Placed\"}]");
        return Map.of("ok", true, "id", orderId);
    }

    @PostMapping("/actions/{action}")
    public Map<String, Object> action(@PathVariable String action,
                                      @RequestBody(required = false) Map<String, Object> body,
                                      HttpSession session) {
        Map<String, Object> user = requireUser(session);
        body = body == null ? Map.of() : body;
        long orderId = number(body.get("orderId")).longValue();
        switch (action) {
            case "accept-order" -> requireRole(user, "store", "admin");
            case "reject-order", "start-preparing", "mark-ready" ->
                requireRole(user, "store", "admin");
            case "cancel-order" -> requireOrderCustomer(orderId, user);
            case "assign-rider" -> requireRole(user, "admin");
            case "approve-store", "suspend-store", "toggle-store", "approve-rider" ->
                requireRole(user, "admin");
            case "pick-up-order", "start-delivery", "complete-delivery" ->
                requireRole(user, "rider", "admin");
            default -> throw new ApiException(HttpStatus.NOT_FOUND, "Unknown action.");
        }

        switch (action) {
            case "accept-order" -> updateOrderStatus(orderId, "accepted", "Store accepted");
            case "start-preparing" -> updateOrderStatus(orderId, "preparing", "Preparing");
            case "mark-ready" -> updateOrderStatus(orderId, "ready_for_pickup", "Ready for pickup");
            case "cancel-order" -> {
                releaseOrder(orderId);
                updateOrderStatus(orderId, "cancelled", "Cancelled by customer");
            }
            case "approve-store" -> jdbc.update("UPDATE stores SET status='approved' WHERE id=?",
                clean(body.get("storeId")));
            case "suspend-store" -> jdbc.update("UPDATE stores SET status='suspended' WHERE id=?",
                clean(body.get("storeId")));
            case "toggle-store" -> jdbc.update("UPDATE stores SET open=NOT open WHERE id=?",
                clean(body.get("storeId")));
            case "approve-rider" -> jdbc.update("UPDATE users SET status='approved' WHERE email=?",
                clean(body.get("email")));
            case "assign-rider" -> {
                String riderEmail = clean(body.get("riderEmail"));
                jdbc.update("UPDATE orders SET rider_email=?, rider_user_id=(SELECT id FROM users WHERE email=?), status='rider_assigned' WHERE id=?",
                    riderEmail, riderEmail, orderId);
                updateOrderStatus(orderId, "rider_assigned", "Rider assigned");
            }
            case "pick-up-order" -> updateOrderStatus(orderId, "picked_up", "Picked up");
            case "start-delivery" -> updateOrderStatus(orderId, "out_for_delivery", "Out for delivery");
            case "complete-delivery" -> {
                completeStock(orderId);
                updateOrderStatus(orderId, "delivered", "Delivered");
            }
            case "reject-order" -> updateOrderStatus(orderId, "cancelled", "Rejected by store");
        }
        return Map.of("ok", true, "message", "Action completed.");
    }

    private Map<String, Object> rankStore(Map<String, Integer> items) {
        List<Map<String, Object>> stores = jdbc.queryForList("""
            SELECT s.id,s.name,s.lat,s.lng,s.prep_minutes,s.reliability
            FROM stores s WHERE s.status='approved' AND s.open=TRUE
            """);
        Map<String, Object> best = null;
        double bestScore = -1;
        for (Map<String, Object> store : stores) {
            String id = String.valueOf(store.get("id"));
            boolean available = true;
            BigDecimal total = BigDecimal.ZERO;
            for (var entry : items.entrySet()) {
                Map<String, Object> row = jdbc.queryForMap(
                    "SELECT price,stock,reserved FROM inventory WHERE store_id=? AND variant_id=?",
                    id, entry.getKey());
                int stock = ((Number) row.get("stock")).intValue();
                int reserved = ((Number) row.get("reserved")).intValue();
                if (stock - reserved < entry.getValue()) {
                    available = false;
                    break;
                }
                total = total.add(((BigDecimal) row.get("price")).multiply(BigDecimal.valueOf(entry.getValue())));
            }
            if (!available) continue;
            double lat = ((Number) store.get("lat")).doubleValue();
            double lng = ((Number) store.get("lng")).doubleValue();
            double distance = distance(CENTER_LAT, CENTER_LNG, lat, lng);
            if (distance > RADIUS_KM) continue;
            int prep = ((Number) store.get("prep_minutes")).intValue();
            double reliability = ((Number) store.get("reliability")).doubleValue();
            double score = 0.25 * (1 - distance / RADIUS_KM) + 0.20 * (1 - prep / 60.0) + 0.15 * reliability;
            if (score > bestScore) {
                bestScore = score;
                best = new HashMap<>(store);
                best.put("total", total);
            }
        }
        return best;
    }

    private List<Map<String, Object>> visibleUsers(Map<String, Object> user) {
        if (user == null) return List.of();
        String role = String.valueOf(user.get("role"));
        if ("admin".equals(role)) {
            return jdbc.queryForList("""
                SELECT id,email,name,role,status,store_id,vehicle,phone
                FROM users ORDER BY created_at DESC
                """).stream().map(this::publicUserRow).toList();
        }
        if ("store".equals(role) || "rider".equals(role)) {
            return jdbc.queryForList("SELECT id,email,name,role,status,store_id,vehicle,phone FROM users WHERE id=?",
                user.get("id")).stream().map(this::publicUserRow).toList();
        }
        return jdbc.queryForList("SELECT id,email,name,role,status,store_id,vehicle,phone FROM users WHERE id=?",
            user.get("id")).stream().map(this::publicUserRow).toList();
    }

    private List<Map<String, Object>> stores() {
        return jdbc.queryForList("""
            SELECT id,name,lat,lng,prep_minutes,reliability,status,open FROM stores
            """).stream().map(row -> {
                Map<String, Object> result = new HashMap<>();
                result.put("id", row.get("id"));
                result.put("name", row.get("name"));
                result.put("lat", row.get("lat"));
                result.put("lng", row.get("lng"));
                result.put("prep", row.get("prep_minutes"));
                result.put("rel", row.get("reliability"));
                result.put("status", row.get("status"));
                result.put("open", row.get("open"));
                return result;
            }).toList();
    }

    private List<Map<String, Object>> products() {
        List<Map<String, Object>> result = new ArrayList<>();
        List<Map<String, Object>> rows = jdbc.queryForList("""
            SELECT id,name,brand,category,description FROM products ORDER BY position
            """);
        for (Map<String, Object> row : rows) {
            Map<String, Object> product = new HashMap<>(row);
            product.put("cat", row.get("category"));
            product.put("desc", row.get("description"));
            List<Map<String, Object>> variants = jdbc.queryForList("""
                SELECT variant_id,label FROM product_variants WHERE product_id=? ORDER BY position
                """, row.get("id")).stream().map(v -> {
                    Map<String, Object> variant = new HashMap<>();
                    variant.put("id", v.get("variant_id"));
                    variant.put("l", v.get("label"));
                    return variant;
                }).toList();
            product.put("v", variants);
            result.add(product);
        }
        return result;
    }

    private Map<String, Object> inventory() {
        Map<String, Object> result = new LinkedHashMap<>();
        jdbc.query("SELECT store_id,variant_id,price,stock,reserved FROM inventory",
            (ResultSet rs) -> {
                Map<String, Object> item = new LinkedHashMap<>();
                item.put("price", rs.getBigDecimal("price").doubleValue());
                item.put("stock", rs.getInt("stock"));
                item.put("res", rs.getInt("reserved"));
                result.put(rs.getString("store_id") + "|" + rs.getString("variant_id"), item);
            });
        return result;
    }

    private List<Map<String, Object>> visibleOrders(Long userId, Map<String, Object> user) {
        if (user == null) return List.of();
        String role = String.valueOf(user.get("role"));
        List<Map<String, Object>> rows;
        if ("admin".equals(role)) {
            rows = jdbc.queryForList("SELECT * FROM orders ORDER BY id DESC");
        } else if ("store".equals(role)) {
            rows = jdbc.queryForList("SELECT * FROM orders WHERE store_id=? ORDER BY id DESC",
                user.get("storeId"));
        } else if ("rider".equals(role)) {
            rows = jdbc.queryForList("SELECT * FROM orders WHERE rider_user_id=? OR status='ready_for_pickup' ORDER BY id DESC",
                userId);
        } else if ("customer".equals(role)) {
            rows = jdbc.queryForList("SELECT * FROM orders WHERE customer_user_id=? ORDER BY id DESC", userId);
        } else {
            return List.of();
        }
        return rows.stream().map(this::publicOrder).toList();
    }

    private Map<String, Object> publicOrder(Map<String, Object> row) {
        Map<String, Object> order = new LinkedHashMap<>();
        order.put("id", ((Number) row.get("id")).longValue());
        order.put("customerEmail", row.get("customer_email"));
        if (row.get("created_at") instanceof java.sql.Timestamp createdAt) {
            order.put("createdAt", createdAt.toInstant().toString());
        }
        order.put("store", row.get("store_id"));
        order.put("rider", row.get("rider_email"));
        order.put("status", row.get("status"));
        order.put("items", parseJson(row.get("items")));
        Object total = row.get("total");
        order.put("total", total instanceof BigDecimal decimal
            ? decimal.doubleValue()
            : number(total).doubleValue());
        order.put("pick", row.get("pickup_code"));
        order.put("drop", row.get("delivery_code"));
        order.put("comm", number(row.get("commission")).doubleValue());
        order.put("hist", parseJson(row.get("history")));
        Object tried = row.get("tried_stores");
        order.put("tried", tried == null ? List.of() : Arrays.asList(tried.toString().replace("{", "").replace("}", "").split(",")));
        order.put("why", Map.of("d", 0.5, "score", 0.8));
        return order;
    }

    private Map<String, Object> publicUserRow(Map<String, Object> row) {
        Map<String, Object> user = new LinkedHashMap<>();
        user.put("id", ((Number) row.get("id")).longValue());
        user.put("email", row.get("email"));
        user.put("name", row.get("name"));
        user.put("role", row.get("role"));
        user.put("status", row.get("status"));
        if (row.get("store_id") != null) user.put("storeId", row.get("store_id"));
        if (row.get("vehicle") != null) user.put("vehicle", row.get("vehicle"));
        if (row.get("phone") != null) user.put("phone", row.get("phone"));
        if (row.get("store_id") != null) {
            List<Map<String, Object>> stores = jdbc.queryForList("""
                SELECT id,name,lat,lng,prep_minutes,reliability,status,open
                FROM stores WHERE id=? 
                """, row.get("store_id"));
            if (!stores.isEmpty()) {
                Map<String, Object> store = stores.get(0);
                Map<String, Object> publicStore = new LinkedHashMap<>();
                publicStore.put("id", store.get("id"));
                publicStore.put("name", store.get("name"));
                publicStore.put("lat", store.get("lat"));
                publicStore.put("lng", store.get("lng"));
                publicStore.put("prep", store.get("prep_minutes"));
                publicStore.put("rel", store.get("reliability"));
                publicStore.put("status", store.get("status"));
                publicStore.put("open", store.get("open"));
                user.put("store", publicStore);
            }
        }
        return user;
    }

    private Map<String, Object> userPublic(long userId) {
        Map<String, Object> row = jdbc.queryForMap("""
            SELECT id,email,name,role,status,store_id,vehicle,phone
            FROM users WHERE id=? 
            """, userId);
        return publicUserRow(row);
    }

    private Map<String, Object> currentUser(HttpSession session) {
        Object userId = session.getAttribute("userId");
        if (!(userId instanceof Number)) return null;
        try {
            return userPublic(((Number) userId).longValue());
        } catch (Exception exception) {
            return null;
        }
    }

    private Map<String, Object> requireUser(HttpSession session) {
        Map<String, Object> user = currentUser(session);
        if (user == null) throw new ApiException(HttpStatus.UNAUTHORIZED, "Please log in.");
        return user;
    }

    private Map<String, Integer> cart(Long userId) {
        if (userId == null) return Map.of();
        Map<String, Integer> cart = new LinkedHashMap<>();
        jdbc.query("SELECT variant_id,quantity FROM shopping_cart_items WHERE user_id=?",
            (ResultSet rs) -> {
                cart.put(rs.getString("variant_id"), rs.getInt("quantity"));
            }, userId);
        return cart;
    }

    private void requireRole(Map<String, Object> user, String... roles) {
        String role = String.valueOf(user.get("role"));
        if (Arrays.asList(roles).contains(role)) return;
        throw new ApiException(HttpStatus.FORBIDDEN, "You do not have permission for this action.");
    }

    private void requireOrderCustomer(long orderId, Map<String, Object> user) {
        Long customerId = jdbc.queryForObject("SELECT customer_user_id FROM orders WHERE id=?", Long.class, orderId);
        if (customerId == null || ((Number) user.get("id")).longValue() != customerId) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You can only cancel your own order.");
        }
    }

    private void updateOrderStatus(long orderId, String status, String note) {
        jdbc.update("UPDATE orders SET status=?, history=?::jsonb WHERE id=?",
            status, "[{\"to\":\"" + status + "\",\"note\":\"" + note + "\"}]", orderId);
        if ("delivered".equals(status)) {
            jdbc.update("UPDATE orders SET commission=total*0.10 WHERE id=?", orderId);
        }
    }

    private void releaseOrder(long orderId) {
        Map<String, Object> row = jdbc.queryForMap("SELECT store_id,items FROM orders WHERE id=?", orderId);
        Map<String, Integer> items = parseJson(row.get("items"));
        for (var entry : items.entrySet()) {
            jdbc.update("UPDATE inventory SET reserved=GREATEST(reserved-?,0) WHERE store_id=? AND variant_id=?",
                entry.getValue(), row.get("store_id"), entry.getKey());
        }
    }

    private void completeStock(long orderId) {
        Map<String, Object> row = jdbc.queryForMap("SELECT store_id,items FROM orders WHERE id=?", orderId);
        Map<String, Integer> items = parseJson(row.get("items"));
        for (var entry : items.entrySet()) {
            jdbc.update("""
                UPDATE inventory SET stock=GREATEST(stock-?,0),reserved=GREATEST(reserved-?,0)
                WHERE store_id=? AND variant_id=?
                """, entry.getValue(), entry.getValue(), row.get("store_id"), entry.getKey());
        }
    }

    private Map<String, Integer> parseItems(Object value) {
        Map<String, Integer> items = new LinkedHashMap<>();
        if (!(value instanceof Map<?, ?> source)) return items;
        for (var entry : source.entrySet()) {
            int quantity = number(entry.getValue()).intValue();
            if (quantity > 0) items.put(String.valueOf(entry.getKey()), quantity);
        }
        return items;
    }

    private Map<String, Integer> parseJson(Object value) {
        if (value == null) return Map.of();
        try {
            Object parsed = mapper.readValue(value.toString(), Object.class);
            if (!(parsed instanceof Map<?, ?> source)) return Map.of();
            Map<String, Integer> result = new LinkedHashMap<>();
            source.forEach((key, val) -> result.put(String.valueOf(key), number(val).intValue()));
            return result;
        } catch (Exception exception) {
            return Map.of();
        }
    }

    private String clean(Object value) {
        return value == null ? "" : String.valueOf(value).trim();
    }

    private Number number(Object value) {
        if (value instanceof Number number) return number;
        try {
            return new BigDecimal(clean(value));
        } catch (Exception exception) {
            return 0;
        }
    }

    private double distance(double lat1, double lng1, double lat2, double lng2) {
        double latRadians1 = Math.toRadians(lat1);
        double latRadians2 = Math.toRadians(lat2);
        double latDelta = Math.toRadians(lat2 - lat1);
        double lngDelta = Math.toRadians(lng2 - lng1);
        double a = Math.sin(latDelta / 2) * Math.sin(latDelta / 2)
            + Math.cos(latRadians1) * Math.cos(latRadians2)
            * Math.sin(lngDelta / 2) * Math.sin(lngDelta / 2);
        return 2 * 6371.0088 * Math.asin(Math.sqrt(a));
    }

    private String randomCode() {
        return String.format("%04d", new Random().nextInt(10000));
    }

    private ResponseEntity<?> error(HttpStatus status, String message) {
        return ResponseEntity.status(status.value()).body(Map.of("error", message));
    }

    private static class ApiException extends RuntimeException {
        private final HttpStatus status;

        ApiException(HttpStatus status, String message) {
            super(message);
            this.status = status;
        }
    }

    @ExceptionHandler(ApiException.class)
    public ResponseEntity<?> handleApiException(ApiException exception) {
        return error(exception.status, exception.getMessage());
    }
}
