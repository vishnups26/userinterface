package com.dashboard.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

public class DashboardDto {

    @Data @Builder
    public static class UserProfile {
        private Long id;
        private String name;
        private String email;
        private String phone;
        private String location;
        private String role;
        private String avatarUrl;
        private String memberSince;
    }

    @Data @Builder
    public static class Metric {
        private Object value;
        private double change;
    }

    @Data @Builder
    public static class Stats {
        private Metric totalOrders;
        private Metric totalSpent;
        private Metric wishlistItems;
        private Metric rewardPoints;
    }

    @Data @Builder
    public static class Notification {
        private String type;   // info | success | warning | error
        private String message;
        private String date;
    }

    @Data @Builder
    public static class ActivityEvent {
        private String type;        // order | delivery | payment | account
        private String title;
        private String description;
        private String date;
    }

    @Data @Builder
    public static class Order {
        private Long   id;
        private String productName;
        private String date;
        private double amount;
        private String status;
    }

    @Data
    public static class ProfileUpdateRequest {
        private String name;
        private String email;
        private String phone;
        private String location;
    }
}
