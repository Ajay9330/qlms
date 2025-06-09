package com.qlms.api.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.qlms.api.model.User;
import com.qlms.api.payload.BulkUserRegistrationPayload;
import com.qlms.api.payload.UserUpdatePayload;
import com.qlms.api.repository.UserRepository;
import com.qlms.api.response.UserProfileResponse;
import com.qlms.api.service.UserService;
import com.qlms.api.utils.JwtUtil;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepo;

    // --- Profile Endpoints ---

    @GetMapping("/profile")
    public ResponseEntity<UserProfileResponse> getUser(HttpServletRequest request) {
        String accessToken = jwtUtil.getAccessTokenFromRequest(request);
        String email = jwtUtil.extractEmail(accessToken);
        var response = userService.getProfile(email);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PutMapping("/profile")
    public ResponseEntity<UserProfileResponse> updateUser(@RequestBody UserUpdatePayload payload,
                                                          HttpServletRequest request) {
        String accessToken = jwtUtil.getAccessTokenFromRequest(request);
        String email = jwtUtil.extractEmail(accessToken);
        var response = userService.updateProfile(payload, email);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    // --- User List for Admin ---

    @GetMapping("/users-list")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserProfileResponse>> getUsersList(@RequestParam boolean approved) {
        var response = userService.getUsersList(approved);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    // --- Toggle User Status (Active/Inactive) ---

    @PutMapping("/toggle-status/{email}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserProfileResponse> toggleUserStatus(@PathVariable String email) {
        UserProfileResponse updatedUser = userService.toggleUserStatus(email);
        return ResponseEntity.ok(updatedUser);
    }

    // --- Approve User ---

    @PostMapping("/approve-user")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> approveUser(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setApproved(true);
        userRepo.save(user);
        return ResponseEntity.ok("User approved successfully");
    }


    // --- Bulk User Registration ---

    @PostMapping("/bulk-register")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> bulkRegisterUsers(
            @RequestBody BulkUserRegistrationPayload payload) {
        Map<String, Object> response = userService.registerBulkUsers(payload);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // --- List All Teachers ---

    @GetMapping("/teachers")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserProfileResponse>> getAllTeachers() {
        List<UserProfileResponse> teachers = userService.getAllTeachers();
        return ResponseEntity.ok(teachers);
    }

    // --- Search Teachers by Name (case-insensitive, partial match) ---

    @GetMapping("/teachers/search")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserProfileResponse>> searchTeachers(@RequestParam("query") String query) {
        List<UserProfileResponse> teachers = userService.searchTeachersByName(query);
        return ResponseEntity.ok(teachers);
    }
}
