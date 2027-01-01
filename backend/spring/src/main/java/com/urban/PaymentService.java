package com.urban;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class PaymentService {
    public static final String CASH_ON_DELIVERY = "cash_on_delivery";

    private final DatabaseService database;

    public PaymentService(DatabaseService database) {
        this.database = database;
    }

    public void createCashOnDelivery(long orderId, BigDecimal amount) {
        database.update("""
            INSERT INTO payments(order_id,method,status,amount)
            VALUES(?,?,'pending',?)
            """, orderId, CASH_ON_DELIVERY, amount);
    }

    public void markCollected(long orderId) {
        database.update("""
            UPDATE payments SET status='collected', collected_at=NOW()
            WHERE order_id=? AND method=?
            """, orderId, CASH_ON_DELIVERY);
    }
}
