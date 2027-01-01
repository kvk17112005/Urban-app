package com.urban;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class OrderService {
    private static final double CENTER_LAT = 14.91;
    private static final double CENTER_LNG = 78.01;

    private final DatabaseService database;
    private final OtpService otp;
    private final PaymentService payments;
    private final ObjectMapper mapper = new ObjectMapper();

    public OrderService(DatabaseService database, OtpService otp, PaymentService payments) {
        this.database = database;
        this.otp = otp;
        this.payments = payments;
    }

    @Transactional
    public long placeOrder(long userId, String email, Map<String, Integer> items) {
        Map<String, Object> selected = rankStore(items);
        if (selected == null) {
            throw new IllegalArgumentException("No nearby store has all items in your cart.");
        }
        String storeId = String.valueOf(selected.get("id"));
        BigDecimal total = (BigDecimal) selected.get("total");
        items.forEach((variantId, quantity) ->
            database.update(
                "UPDATE inventory SET reserved=reserved+? WHERE store_id=? AND variant_id=?",
                quantity, storeId, variantId
            )
        );

        String itemsJson;
        try {
            itemsJson = mapper.writeValueAsString(items);
        } catch (Exception exception) {
            throw new IllegalStateException("Could not create order.", exception);
        }

        long orderId = database.queryForObject("""
            INSERT INTO orders(customer_email,customer_user_id,store_id,status,items,total,pickup_code,delivery_code,history)
            VALUES(?,?,?,?,CAST(? AS jsonb),?,?,?,?::jsonb)
            RETURNING id
            """, Long.class, email, userId, storeId, "store_pending", itemsJson, total,
            otp.generateCode(), otp.generateCode(), "[{\"to\":\"store_pending\",\"note\":\"Placed\"}]");

        database.update(
            "INSERT INTO shopping_carts(user_id) VALUES(?) ON CONFLICT(user_id) DO UPDATE SET updated_at=NOW()",
            userId
        );
        database.update("DELETE FROM shopping_cart_items WHERE user_id=?", userId);
        payments.createCashOnDelivery(orderId, total);
        return orderId;
    }

    private Map<String, Object> rankStore(Map<String, Integer> items) {
        List<Map<String, Object>> stores = database.queryForList("""
            SELECT id,name,lat,lng,prep_minutes,reliability
            FROM stores WHERE status='approved' AND open=TRUE
            """);
        Map<String, Object> best = null;
        double bestScore = -1;
        for (Map<String, Object> store : stores) {
            String storeId = String.valueOf(store.get("id"));
            boolean available = true;
            BigDecimal total = BigDecimal.ZERO;
            for (var entry : items.entrySet()) {
                Map<String, Object> row = database.queryForMap(
                    "SELECT price,stock,reserved FROM inventory WHERE store_id=? AND variant_id=?",
                    storeId, entry.getKey()
                );
                int stock = ((Number) row.get("stock")).intValue();
                int reserved = ((Number) row.get("reserved")).intValue();
                if (stock - reserved < entry.getValue()) {
                    available = false;
                    break;
                }
                total = total.add(
                    ((BigDecimal) row.get("price")).multiply(BigDecimal.valueOf(entry.getValue()))
                );
            }
            if (!available) continue;
            double lat = ((Number) store.get("lat")).doubleValue();
            double lng = ((Number) store.get("lng")).doubleValue();
            double distance = distance(CENTER_LAT, CENTER_LNG, lat, lng);
            double score = ((Number) store.get("reliability")).doubleValue()
                - distance * 0.02 - ((Number) store.get("prep_minutes")).doubleValue() * 0.003;
            if (score > bestScore) {
                bestScore = score;
                best = new LinkedHashMap<>(store);
                best.put("total", total);
            }
        }
        return best;
    }

    private double distance(double lat1, double lng1, double lat2, double lng2) {
        double latDelta = Math.toRadians(lat2 - lat1);
        double lngDelta = Math.toRadians(lng2 - lng1);
        double a = Math.sin(latDelta / 2) * Math.sin(latDelta / 2)
            + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
            * Math.sin(lngDelta / 2) * Math.sin(lngDelta / 2);
        return 2 * 6371.0088 * Math.asin(Math.sqrt(a));
    }
}
