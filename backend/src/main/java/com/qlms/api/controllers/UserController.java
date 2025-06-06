package com.qlms.api.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.qlms.api.response.UserProfileResponse;
import com.qlms.api.service.UserService;
import com.qlms.api.utils.JwtUtil;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import com.qlms.api.payload.UserUpdatePayload;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @GetMapping("/profile")
    public ResponseEntity<UserProfileResponse> getUser(HttpServletRequest request) {

        String accessToken = jwtUtil.getAccessTokenFromRequest(request);
        System.out.println(accessToken);
        String email = jwtUtil.extractEmail(accessToken);

        var response = userService.getProfile(email);
        return new ResponseEntity<UserProfileResponse>(response, HttpStatus.OK);
    }

    @PutMapping("/profile")
    public ResponseEntity<UserProfileResponse> updateUser(@RequestBody UserUpdatePayload payload,
            HttpServletRequest request) {

        String accessToken = jwtUtil.getAccessTokenFromRequest(request);
        String email = jwtUtil.extractEmail(accessToken);

        var response = userService.updateProfile(payload, email);
        return new ResponseEntity<UserProfileResponse>(response, HttpStatus.OK);

    }

    @GetMapping("/users-list")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserProfileResponse>> getUsersList(@RequestParam boolean approved) {
        var response = userService.getUsersList(approved);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PutMapping("/toggle-status/{email}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserProfileResponse> toggleUserStatus(@PathVariable String email) {
        UserProfileResponse updatedUser = userService.toggleUserStatus(email);
        return ResponseEntity.ok(updatedUser);
    }
}
