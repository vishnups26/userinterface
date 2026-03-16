package com.dashboard.controller;

import com.dashboard.dto.DashboardDto.*;
import com.dashboard.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DashboardController {

    private final DashboardService dashboardService;

    /** GET /api/dashboard/profile */
    @GetMapping("/profile")
    public ResponseEntity<UserProfile> getProfile() {
        return ResponseEntity.ok(dashboardService.getProfile());
    }

    /** PUT /api/dashboard/profile */
    @PutMapping("/profile")
    public ResponseEntity<UserProfile> updateProfile(@RequestBody ProfileUpdateRequest req) {
        return ResponseEntity.ok(dashboardService.updateProfile(req));
    }

    /** GET /api/dashboard/stats */
    @GetMapping("/stats")
    public ResponseEntity<Stats> getStats() {
        return ResponseEntity.ok(dashboardService.getStats());
    }

    /** GET /api/dashboard/notifications */
    @GetMapping("/notifications")
    public ResponseEntity<List<Notification>> getNotifications() {
        return ResponseEntity.ok(dashboardService.getNotifications());
    }

    /** GET /api/dashboard/activity */
    @GetMapping("/activity")
    public ResponseEntity<List<ActivityEvent>> getActivity() {
        return ResponseEntity.ok(dashboardService.getActivity());
    }

    /** GET /api/dashboard/orders */
    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getOrders() {
        return ResponseEntity.ok(dashboardService.getOrders());
    }

    /** GET /api/dashboard/health */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "backend-service"));
    }
}
