package com.urban;

import java.math.BigDecimal;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Map;
import java.util.HashMap;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowCallbackHandler;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class UrbanControllerTests {
    private final JdbcTemplate jdbc = mock(JdbcTemplate.class);
    private final UrbanController controller = new UrbanController(jdbc, null, null, null, null, null);

    @Test
    void stateIncludesSingleSavedItemAndItsInventory() throws SQLException {
        MockHttpSession session = new MockHttpSession();
        session.setAttribute("userId", 1L);
        ResultSet row = mock(ResultSet.class);
        when(row.getString("variant_id")).thenReturn("rice5");
        when(row.getString("store_id")).thenReturn("A");
        when(row.getInt("quantity")).thenReturn(1);
        when(row.getInt("stock")).thenReturn(8);
        when(row.getBigDecimal("price")).thenReturn(BigDecimal.valueOf(375));
        JdbcTemplate stateJdbc = mock(JdbcTemplate.class, call -> {
            if (call.getMethod().getName().equals("query") && call.getArguments().length >= 2
                    && call.getArgument(1) instanceof RowCallbackHandler handler) {
                String sql = call.getArgument(0);
                if ("SELECT variant_id,quantity FROM shopping_cart_items WHERE user_id=?".equals(sql)) {
                    assertEquals(1L, call.getArgument(2, Long.class));
                } else if (!"SELECT store_id,variant_id,price,stock,reserved FROM inventory".equals(sql)) {
                    return RETURNS_DEFAULTS.answer(call);
                }
                // JdbcTemplate positions the cursor on the row before calling processRow.
                handler.processRow(row);
                return null;
            }
            return RETURNS_DEFAULTS.answer(call);
        });
        when(stateJdbc.queryForMap("""
            SELECT id,email,name,role,status,store_id,vehicle,phone
            FROM users WHERE id=?
            """, 1L)).thenReturn(Map.of("id", 1L, "email", "test@example.com",
                "name", "Test User", "role", "customer", "status", "active"));

        var state = assertInstanceOf(Map.class,
            new UrbanController(stateJdbc, null, null, null, null, null).state(session).get("state"));
        assertEquals(Map.of("rice5", 1), state.get("cart"));
        assertEquals(Map.of("A|rice5", Map.of("price", 375.0, "stock", 8, "res", 0)), state.get("inv"));
        verify(row, never()).next();
    }

    private Map<String, Object> signupBody(String role) {
        return Map.of("name", "Test User", "email", "test@example.com",
            "password", "TestPassword123", "role", role, "shopName", "Test Shop", "vehicle", "AP 02 AB 1234");
    }

    @ParameterizedTest
    @ValueSource(strings = {"customer", "store", "rider"})
    void signupWithoutPhoneSucceeds(String role) {
        when(jdbc.queryForObject("SELECT COUNT(*) FROM users WHERE email=?", Integer.class, "test@example.com")).thenReturn(0);
        when(jdbc.queryForObject("SELECT id FROM users WHERE email=?", Long.class, "test@example.com")).thenReturn(1L);
        when(jdbc.queryForMap("""
            SELECT id,email,name,role,status,store_id,vehicle,phone
            FROM users WHERE id=?
            """, 1L)).thenReturn(Map.of(
            "id", 1L, "email", "test@example.com", "name", "Test User", "role", role, "status", "active"));
        MockHttpSession session = new MockHttpSession();

        var response = controller.signup(signupBody(role), session);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertEquals(1L, session.getAttribute("userId"));
    }

    @Test
    void missingCountReturnsErrorWithoutCreatingSession() {
        MockHttpSession session = new MockHttpSession();
        var response = controller.signup(signupBody("customer"), session);
        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
        assertNull(session.getAttribute("userId"));
    }

    @Test
    void missingCreatedUserIdReturnsErrorWithoutCreatingSession() {
        when(jdbc.queryForObject("SELECT COUNT(*) FROM users WHERE email=?", Integer.class, "test@example.com")).thenReturn(0);
        MockHttpSession session = new MockHttpSession();
        var response = controller.signup(signupBody("customer"), session);
        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
        assertNull(session.getAttribute("userId"));
    }

    @ParameterizedTest
    @ValueSource(strings = {"bad-email", "user@@example.com", "user@example", "user name@example.com"})
    void invalidEmailsAreRejectedBeforeDatabaseWrites(String email) {
        Map<String, Object> body = new HashMap<>(signupBody("customer"));
        body.put("email", email);
        assertEquals(HttpStatus.BAD_REQUEST, controller.signup(body, new MockHttpSession()).getStatusCode());
        verifyNoInteractions(jdbc);
    }

    @ParameterizedTest
    @ValueSource(strings = {"1234", "1234567890", "abc9876543210", "+919876543210"})
    void invalidOptionalPhoneIsRejected(String phone) {
        Map<String, Object> body = new HashMap<>(signupBody("customer"));
        body.put("phone", phone);
        assertEquals(HttpStatus.BAD_REQUEST, controller.signup(body, new MockHttpSession()).getStatusCode());
        verifyNoInteractions(jdbc);
    }

    @ParameterizedTest
    @ValueSource(strings = {"store", "rider"})
    void partnerDetailsAreRequired(String role) {
        Map<String, Object> body = new HashMap<>(signupBody(role));
        body.remove("shopName");
        body.remove("vehicle");
        assertEquals(HttpStatus.BAD_REQUEST, controller.signup(body, new MockHttpSession()).getStatusCode());
        verifyNoInteractions(jdbc);
    }

    @Test
    void oversizedUtf8PasswordIsRejected() {
        Map<String, Object> body = new HashMap<>(signupBody("customer"));
        body.put("password", "é".repeat(37));
        assertEquals(HttpStatus.BAD_REQUEST, controller.signup(body, new MockHttpSession()).getStatusCode());
        verifyNoInteractions(jdbc);
    }

    @Test
    void duplicateEmailReturnsConflict() {
        when(jdbc.queryForObject("SELECT COUNT(*) FROM users WHERE email=?", Integer.class, "test@example.com")).thenReturn(1);
        MockHttpSession session = new MockHttpSession();
        assertEquals(HttpStatus.CONFLICT, controller.signup(signupBody("customer"), session).getStatusCode());
        assertNull(session.getAttribute("userId"));
    }

    @Test
    void loginPreservesPasswordWhitespace() {
        String password = "  TestPassword123  ";
        when(jdbc.queryForList("SELECT id,password_hash FROM users WHERE email=?", "test@example.com"))
            .thenReturn(List.of(Map.of("id", 1L, "password_hash", new BCryptPasswordEncoder().encode(password))));
        when(jdbc.queryForMap("""
            SELECT id,email,name,role,status,store_id,vehicle,phone
            FROM users WHERE id=?
            """, 1L)).thenReturn(Map.of("id", 1L, "email", "test@example.com", "name", "Test User", "role", "customer", "status", "active"));
        var response = controller.login(Map.of("email", "TEST@example.com", "password", password), new MockHttpSession());
        assertEquals(HttpStatus.OK, response.getStatusCode());
        var incorrect = controller.login(Map.of("email", "test@example.com", "password", password.trim()), new MockHttpSession());
        assertEquals(HttpStatus.UNAUTHORIZED, incorrect.getStatusCode());
    }
}
