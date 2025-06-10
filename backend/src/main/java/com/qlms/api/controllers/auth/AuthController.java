package com.qlms.api.controllers.auth;

import java.time.LocalDateTime;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.qlms.api.model.PasswordResetToken;
import com.qlms.api.model.Role;
import com.qlms.api.model.User;
import com.qlms.api.payload.ResetPasswordPayload;
import com.qlms.api.payload.StudentLoginPayload;
import com.qlms.api.payload.StudentSignupPayload;
import com.qlms.api.repository.PasswordResetTokenRepository;
import com.qlms.api.repository.UserRepository;
import com.qlms.api.response.UserProfileResponse;
import com.qlms.api.utils.JwtUtil;
import com.qlms.api.service.EmailService;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private EmailService emailService;

    @PostMapping("/signup")
    public String signup(@RequestBody StudentSignupPayload payload, HttpServletResponse response) {
        if (userRepo.existsByEmail(payload.getEmail())) {
            return "Email already exists!";
        }

        User user = new User();
        user.setEmail(payload.getEmail());
        user.setPassword(passwordEncoder.encode(payload.getPassword()));
        user.setRegistrationDateTime(LocalDateTime.now());

        String role = payload.getRole().toUpperCase();

        if (role.equals("STUDENT") || role.equals("TEACHER")) {

            user.setRole(Role.valueOf(role));
            user.setApproved(false);

            userRepo.save(user);
            return "Signup successful!";

        } else {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            return "Invalid request";
        }

    }

    @PostMapping("/login")
    public ResponseEntity<UserProfileResponse> login(@RequestBody StudentLoginPayload payload,
            HttpServletResponse response) {
        User user = userRepo.findByEmail(payload.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if (!passwordEncoder.matches(payload.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        String accessToken = jwtUtil.generateAccessToken(user);
        String refreshToken = jwtUtil.generateRefreshToken(user);

        Cookie accessCookie = new Cookie("accessToken", accessToken);
        accessCookie.setHttpOnly(true);
        accessCookie.setPath("/");
        accessCookie.setMaxAge(60 * 60);

        Cookie refreshCookie = new Cookie("refreshToken", refreshToken);
        refreshCookie.setHttpOnly(true);
        refreshCookie.setPath("/");
        refreshCookie.setMaxAge(7 * 24 * 60 * 60);

        response.addCookie(accessCookie);
        response.addCookie(refreshCookie);

        UserProfileResponse loggedInUser = user.toUserProfileResponse();

        return ResponseEntity.ok(loggedInUser);
    }

    @GetMapping("/refresh")
    public String refreshToken(HttpServletRequest request, HttpServletResponse response) {
        String refreshToken = null;
        for (Cookie cookie : request.getCookies()) {
            if (cookie.getName().equals("refreshToken")) {
                refreshToken = cookie.getValue();
                break;
            }
        }

        if (refreshToken == null || !jwtUtil.isTokenValid(refreshToken)) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            return "Invalid or missing refresh token";
        }

        String email = jwtUtil.extractEmail(refreshToken);
        var user = userRepo.findByEmail(email).orElseThrow();

        String newAccessToken = jwtUtil.generateAccessToken(user);
        Cookie accessCookie = new Cookie("accessToken", newAccessToken);
        accessCookie.setHttpOnly(true);
        accessCookie.setPath("/");
        accessCookie.setMaxAge(15 * 60);
        response.addCookie(accessCookie);

        return "Access token refreshed";
    }

    @PostMapping("/logout")
    public String logout(HttpServletResponse response) {
        Cookie accessTokenCookie = new Cookie("accessToken", null);
        accessTokenCookie.setHttpOnly(true);
        accessTokenCookie.setPath("/");
        accessTokenCookie.setMaxAge(0);

        Cookie refreshTokenCookie = new Cookie("refreshToken", null);
        refreshTokenCookie.setHttpOnly(true);
        refreshTokenCookie.setPath("/");
        refreshTokenCookie.setMaxAge(0);

        response.addCookie(accessTokenCookie);
        response.addCookie(refreshTokenCookie);

        return "Logged out successfully";
    }

    @PostMapping("/admin/signup")
    public String adminSignup(@RequestBody StudentSignupPayload payload) {
        if (userRepo.existsByRole(Role.ADMIN)) {
            return "Admin already exists. Registration denied.";
        }

        if (userRepo.existsByEmail(payload.getEmail())) {
            return "Email already exists!";
        }

        User user = new User();
        user.setEmail(payload.getEmail());
        user.setPassword(passwordEncoder.encode(payload.getPassword()));
        user.setRole(Role.ADMIN);
        user.setApproved(true);
        user.setRegistrationDateTime(LocalDateTime.now());

        userRepo.save(user);
        return "Admin signup successful!";
    }

    @PostMapping("/admin/login")
    public String adminLogin(@RequestBody StudentLoginPayload payload, HttpServletResponse response) {
        User user = userRepo.findByEmail(payload.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if (user.getRole() != Role.ADMIN) {
            return "Access denied: not an admin.";
        }

        if (!passwordEncoder.matches(payload.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        String accessToken = jwtUtil.generateAccessToken(user);
        String refreshToken = jwtUtil.generateRefreshToken(user);

        Cookie accessCookie = new Cookie("accessToken", accessToken);
        accessCookie.setHttpOnly(true);
        accessCookie.setPath("/");
        accessCookie.setMaxAge(60 * 60);

        Cookie refreshCookie = new Cookie("refreshToken", refreshToken);
        refreshCookie.setHttpOnly(true);
        refreshCookie.setPath("/");
        refreshCookie.setMaxAge(7 * 24 * 60 * 60);

        response.addCookie(accessCookie);
        response.addCookie(refreshCookie);

        return "Admin login successful";
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody ResetPasswordPayload payload) {
        PasswordResetToken resetToken = tokenRepository.findByToken(payload.getToken());

        if (resetToken == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid token"));
        }

        if (resetToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            tokenRepository.delete(resetToken);
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Token has expired"));
        }

        User user = resetToken.getUser();
        System.out.println(user);
        user.setPassword(passwordEncoder.encode(payload.getNewPassword()));
        user.setApproved(true);
        userRepo.save(user);

        tokenRepository.delete(resetToken);

        return ResponseEntity.ok()
                .body(Map.of("message", "Password reset successfully", "approved", true));
    }

    @PostMapping("/resend-reset-email")
    public ResponseEntity<?> resendResetEmail(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        try {
            emailService.sendPasswordResetEmail(email);
            return ResponseEntity.ok()
                    .body(Map.of("message", "Password reset email sent successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Failed to send reset email: " + e.getMessage()));
        }
    }
    
    

}
