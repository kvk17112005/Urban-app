package com.urban;

import org.springframework.stereotype.Service;

import java.security.SecureRandom;

@Service
public class OtpService {
    private final SecureRandom random = new SecureRandom();

    public String generateCode() {
        return String.format("%04d", random.nextInt(10000));
    }

    public boolean matches(String expected, String supplied) {
        return expected != null && expected.equals(supplied);
    }
}
