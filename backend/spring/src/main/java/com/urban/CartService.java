package com.urban;

import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class CartService {
    private final DatabaseService database;

    public CartService(DatabaseService database) {
        this.database = database;
    }

    public Map<String, Integer> getCart(Long userId) {
        if (userId == null) return Map.of();
        Map<String, Integer> cart = new LinkedHashMap<>();
        database.queryForList(
            "SELECT variant_id, quantity FROM shopping_cart_items WHERE user_id=?",
            userId
        ).forEach(row -> cart.put(String.valueOf(row.get("variant_id")), ((Number) row.get("quantity")).intValue()));
        return cart;
    }

    public void replaceCart(Long userId, Map<String, Integer> items) {
        database.update(
            "INSERT INTO shopping_carts(user_id) VALUES(?) ON CONFLICT(user_id) DO UPDATE SET updated_at=NOW()",
            userId
        );
        database.update("DELETE FROM shopping_cart_items WHERE user_id=?", userId);
        items.forEach((variantId, quantity) -> {
            if (quantity > 0) {
                database.update(
                    "INSERT INTO shopping_cart_items(user_id,variant_id,quantity) VALUES(?,?,?)",
                    userId, variantId, quantity
                );
            }
        });
    }
}
