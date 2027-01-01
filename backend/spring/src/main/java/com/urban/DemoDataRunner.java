package com.urban;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DemoDataRunner implements ApplicationRunner {
    private final JdbcTemplate jdbc;
    private final BCryptPasswordEncoder passwords = new BCryptPasswordEncoder();

    public DemoDataRunner(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Override
    public void run(ApplicationArguments args) {
        jdbc.execute("ALTER TABLE users ADD COLUMN IF NOT EXISTS firebase_uid TEXT");
        jdbc.execute("ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL");
        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS stores (
              id TEXT PRIMARY KEY, name TEXT NOT NULL, lat DOUBLE PRECISION NOT NULL,
              lng DOUBLE PRECISION NOT NULL, prep_minutes INTEGER NOT NULL DEFAULT 15,
              reliability DOUBLE PRECISION NOT NULL DEFAULT 0.8,
              status TEXT NOT NULL DEFAULT 'pending', open BOOLEAN NOT NULL DEFAULT TRUE,
              created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            )
            """);
        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS users (
              id BIGSERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
              name TEXT NOT NULL, role TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'active',
              store_id TEXT, vehicle TEXT, phone TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            )
            """);
        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS products (
              id TEXT PRIMARY KEY, name TEXT NOT NULL, brand TEXT, category TEXT,
              description TEXT, position INTEGER NOT NULL DEFAULT 0,
              created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            )
            """);
        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS product_variants (
              variant_id TEXT PRIMARY KEY, product_id TEXT NOT NULL REFERENCES products(id),
              label TEXT NOT NULL, position INTEGER NOT NULL DEFAULT 0
            )
            """);
        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS inventory (
              store_id TEXT NOT NULL REFERENCES stores(id),
              variant_id TEXT NOT NULL REFERENCES product_variants(variant_id),
              price NUMERIC(10,2) NOT NULL, stock INTEGER NOT NULL DEFAULT 0,
              reserved INTEGER NOT NULL DEFAULT 0,
              PRIMARY KEY (store_id, variant_id)
            )
            """);
        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS shopping_carts (
              user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
              updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            )
            """);
        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS shopping_cart_items (
              user_id BIGINT NOT NULL REFERENCES shopping_carts(user_id) ON DELETE CASCADE,
              variant_id TEXT NOT NULL REFERENCES product_variants(variant_id),
              quantity INTEGER NOT NULL, PRIMARY KEY (user_id, variant_id)
            )
            """);
        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS orders (
              id BIGSERIAL PRIMARY KEY, customer_email TEXT NOT NULL,
              customer_user_id BIGINT, store_id TEXT NOT NULL, rider_email TEXT,
              rider_user_id BIGINT, status TEXT NOT NULL DEFAULT 'store_pending',
              items JSONB NOT NULL, total NUMERIC(10,2) NOT NULL,
              pickup_code TEXT, delivery_code TEXT, commission NUMERIC(10,2) NOT NULL DEFAULT 0,
              history JSONB NOT NULL DEFAULT '[]'::jsonb,
              tried_stores TEXT[] NOT NULL DEFAULT '{}',
              created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            )
            """);
        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS payments (
              id BIGSERIAL PRIMARY KEY,
              order_id BIGINT NOT NULL UNIQUE REFERENCES orders(id) ON DELETE CASCADE,
              method TEXT NOT NULL,
              status TEXT NOT NULL DEFAULT 'pending',
              amount NUMERIC(10,2) NOT NULL,
              collected_at TIMESTAMPTZ,
              created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            )
            """);

        seedStore("A", "Sri Lakshmi Textiles", 14.912, 78.011, 10, 0.90);
        seedStore("B", "Balaji Men's Wear", 14.930, 78.020, 20, 0.80);
        seedStore("C", "Venkateswara Stores", 14.970, 78.050, 10, 0.90);

        seedProduct("shirt", "Men's Casual Shirt", "Urbanite", "Men's Fashion", "Cotton, regular fit.", 0,
            new String[][]{{"shirtM", "M / Blue"}, {"shirtL", "L / Blue"}});
        seedProduct("trouser", "Slim Fit Trousers", "Classic", "Men's Fashion", "Stretch fabric, mid rise.", 1,
            new String[][]{{"trs32", "32 / Grey"}, {"trs34", "34 / Grey"}});
        seedProduct("oil", "Sunflower Oil 1L", "Golden Drop", "Groceries", "Refined, sealed pouch.", 2,
            new String[][]{{"oil1", "1 L"}});
        seedProduct("rice", "Sona Masoori Rice 5kg", "Annapurna", "Groceries", "Aged, low starch.", 3,
            new String[][]{{"rice5", "5 kg"}});

        seedInventory("A", "shirtM", 699, 5);
        seedInventory("B", "shirtM", 649, 2);
        seedInventory("C", "shirtM", 749, 8);
        seedInventory("A", "shirtL", 799, 1);
        seedInventory("A", "trs32", 999, 3);
        seedInventory("B", "trs32", 949, 4);
        seedInventory("A", "oil1", 165, 10);
        seedInventory("B", "oil1", 158, 6);
        seedInventory("B", "rice5", 360, 8);
        seedInventory("A", "rice5", 375, 4);

        seedUser("customer@urban.app", "Customer@2026", "Demo Customer", "customer", "active", null, null, "9876543210");
        seedUser("store@urban.app", "Store@2026", "Demo Store Owner", "store", "active", "A", null, null);
        seedUser("rider@urban.app", "Rider@2026", "Demo Rider", "rider", "approved", null, "KA-01-URBAN", null);
        seedUser("admin@urban.app", "UrbanAdmin@2026", "URBAN Admin", "admin", "active", null, null, null);
        jdbc.update("UPDATE stores SET status='approved' WHERE id='A'");
    }

    private void seedStore(String id, String name, double lat, double lng, int prep, double reliability) {
        jdbc.update("""
            INSERT INTO stores(id,name,lat,lng,prep_minutes,reliability,status,open)
            VALUES(?,?,?,?,?,?,CASE WHEN ?='A' THEN 'approved' ELSE 'pending' END,TRUE)
            ON CONFLICT(id) DO NOTHING
            """, id, name, lat, lng, prep, reliability, id);
    }

    private void seedProduct(String id, String name, String brand, String category, String description, int position,
                             String[][] variants) {
        jdbc.update("""
            INSERT INTO products(id,name,brand,category,description,position)
            VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE
            SET name=EXCLUDED.name, brand=EXCLUDED.brand, category=EXCLUDED.category,
                description=EXCLUDED.description, position=EXCLUDED.position
            """, id, name, brand, category, description, position);
        int variantPosition = 0;
        for (String[] variant : variants) {
            jdbc.update("""
                INSERT INTO product_variants(variant_id,product_id,label,position)
                VALUES(?,?,?,?) ON CONFLICT(variant_id) DO UPDATE
                SET product_id=EXCLUDED.product_id, label=EXCLUDED.label, position=EXCLUDED.position
                """, variant[0], id, variant[1], variantPosition++);
        }
    }

    private void seedInventory(String storeId, String variantId, double price, int stock) {
        jdbc.update("""
            INSERT INTO inventory(store_id,variant_id,price,stock,reserved)
            VALUES(?,?,?, ?,0) ON CONFLICT(store_id,variant_id) DO NOTHING
            """, storeId, variantId, price, stock);
    }

    private void seedUser(String email, String password, String name, String role, String status,
                          String storeId, String vehicle, String phone) {
        Integer count = jdbc.queryForObject("SELECT COUNT(*) FROM users WHERE email=?", Integer.class, email);
        if (count != null && count > 0) {
            jdbc.update("UPDATE users SET password_hash=?, name=?, role=?, status=?, store_id=?, vehicle=?, phone=? WHERE email=?",
                passwords.encode(password), name, role, status, storeId, vehicle, phone, email);
            return;
        }
        jdbc.update("""
            INSERT INTO users(email,password_hash,name,role,status,store_id,vehicle,phone)
            VALUES(?,?,?,?,?,?,?,?)
            """, email, passwords.encode(password), name, role, status, storeId, vehicle, phone);
    }
}
