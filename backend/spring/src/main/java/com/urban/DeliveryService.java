package com.urban;

import org.springframework.stereotype.Service;

@Service
public class DeliveryService {
    private final DatabaseService database;
    private final OtpService otp;

    public DeliveryService(DatabaseService database, OtpService otp) {
        this.database = database;
        this.otp = otp;
    }

    public void assignRider(long orderId, String riderEmail) {
        database.update("""
            UPDATE orders SET rider_email=?, rider_user_id=(SELECT id FROM users WHERE email=?),
            status='rider_assigned' WHERE id=?
            """, riderEmail, riderEmail, orderId);
    }

    public void verifyPickup(long orderId, String suppliedCode) {
        String expected = database.queryForObject(
            "SELECT pickup_code FROM orders WHERE id=?", String.class, orderId
        );
        if (!otp.matches(expected, suppliedCode)) {
            throw new IllegalArgumentException("Pickup code is incorrect.");
        }
    }

    public void verifyDelivery(long orderId, String suppliedCode) {
        String expected = database.queryForObject(
            "SELECT delivery_code FROM orders WHERE id=?", String.class, orderId
        );
        if (!otp.matches(expected, suppliedCode)) {
            throw new IllegalArgumentException("Delivery code is incorrect.");
        }
    }
}
