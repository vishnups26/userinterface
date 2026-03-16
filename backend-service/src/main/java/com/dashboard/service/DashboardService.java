package com.dashboard.service;

import com.dashboard.dto.DashboardDto.*;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * In-memory mock service — replace with real DB calls (JPA / MongoDB)
 * when connecting a database.
 */
@Service
public class DashboardService {

    // ── Simulated user store (replace with DB) ─────────────
    private UserProfile currentUser = UserProfile.builder()
            .id(1L)
            .name("Alex Morgan")
            .email("alex.morgan@example.com")
            .phone("+1 (555) 234-5678")
            .location("San Francisco, CA")
            .role("Premium Member")
            .avatarUrl("")
            .memberSince("2022-03-15T00:00:00")
            .build();

    public UserProfile getProfile() {
        return currentUser;
    }

    public UserProfile updateProfile(ProfileUpdateRequest req) {
        if (req.getName()     != null) currentUser.setName(req.getName());
        if (req.getEmail()    != null) currentUser.setEmail(req.getEmail());
        if (req.getPhone()    != null) currentUser.setPhone(req.getPhone());
        if (req.getLocation() != null) currentUser.setLocation(req.getLocation());
        return currentUser;
    }

    public Stats getStats() {
        return Stats.builder()
                .totalOrders(Metric.builder().value(148).change(12.5).build())
                .totalSpent(Metric.builder().value(4_820.75).change(8.3).build())
                .wishlistItems(Metric.builder().value(23).change(-2.1).build())
                .rewardPoints(Metric.builder().value(3_410).change(21.0).build())
                .build();
    }

    public List<Notification> getNotifications() {
        return List.of(
                Notification.builder().type("success").message("Your order #1042 has been delivered!").date("2026-03-15T10:00:00").build(),
                Notification.builder().type("info").message("Flash sale starts tomorrow — up to 40% off.").date("2026-03-14T09:00:00").build(),
                Notification.builder().type("warning").message("Your payment method expires next month.").date("2026-03-13T08:00:00").build(),
                Notification.builder().type("info").message("New wishlist item back in stock.").date("2026-03-12T07:30:00").build()
        );
    }

    public List<ActivityEvent> getActivity() {
        return List.of(
                ActivityEvent.builder().type("delivery").title("Order Delivered").description("Order #1042 — Sony WH-1000XM5").date("2026-03-15T10:00:00").build(),
                ActivityEvent.builder().type("order").title("New Order Placed").description("Order #1043 — MacBook Air M3").date("2026-03-14T15:30:00").build(),
                ActivityEvent.builder().type("payment").title("Payment Successful").description("$1,299.00 charged to Visa ••4242").date("2026-03-14T15:31:00").build(),
                ActivityEvent.builder().type("order").title("Order Shipped").description("Order #1041 — Nike Air Max").date("2026-03-13T12:00:00").build(),
                ActivityEvent.builder().type("account").title("Profile Updated").description("Email and phone number updated.").date("2026-03-11T09:00:00").build(),
                ActivityEvent.builder().type("delivery").title("Order Delivered").description("Order #1040 — Kindle Paperwhite").date("2026-03-10T14:00:00").build(),
                ActivityEvent.builder().type("payment").title("Refund Processed").description("$59.99 refunded to Visa ••4242").date("2026-03-08T11:00:00").build(),
                ActivityEvent.builder().type("account").title("Reward Points Earned").description("Earned 340 points from recent purchases.").date("2026-03-07T10:00:00").build()
        );
    }

    public List<Order> getOrders() {
        return List.of(
                Order.builder().id(1043L).productName("MacBook Air M3").date("2026-03-14T15:30:00").amount(1299.00).status("PROCESSING").build(),
                Order.builder().id(1042L).productName("Sony WH-1000XM5").date("2026-03-10T10:00:00").amount(349.99).status("DELIVERED").build(),
                Order.builder().id(1041L).productName("Nike Air Max 270").date("2026-03-08T09:00:00").amount(159.99).status("SHIPPED").build(),
                Order.builder().id(1040L).productName("Kindle Paperwhite").date("2026-03-01T11:00:00").amount(139.99).status("DELIVERED").build(),
                Order.builder().id(1039L).productName("Logitech MX Keys").date("2026-02-25T14:00:00").amount(109.99).status("DELIVERED").build(),
                Order.builder().id(1038L).productName("Samsung 4K Monitor").date("2026-02-20T10:30:00").amount(499.99).status("DELIVERED").build(),
                Order.builder().id(1037L).productName("AirPods Pro 2nd Gen").date("2026-02-14T09:00:00").amount(249.99).status("CANCELLED").build(),
                Order.builder().id(1036L).productName("Mechanical Keyboard").date("2026-02-10T16:00:00").amount(189.99).status("DELIVERED").build()
        );
    }
}
