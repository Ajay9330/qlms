package com.qlms.api.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.qlms.api.model.Role;
import com.qlms.api.model.User;
import com.qlms.api.payload.BulkUserRegistrationPayload;
import com.qlms.api.payload.UserUpdatePayload;
import com.qlms.api.repository.UserRepository;
import com.qlms.api.response.UserProfileResponse;

@Service
public class UserService {

    private final UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private EmailService emailService;

    @Autowired
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    public UserProfileResponse getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));
        return user.toUserProfileResponse();
    }

    public UserProfileResponse updateProfile(UserUpdatePayload payload, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        user.setName(payload.getName());
        user.setImageURL(payload.getImageURL());
        user.setProfileCompleted(true);

        userRepository.save(user);

        return user.toUserProfileResponse();
    }

    public List<UserProfileResponse> getUsersList(boolean approved) {
        List<User> users = userRepository.findByApprovedAndRoleNot(approved, Role.ADMIN);
        return users.stream()
                .map(User::toUserProfileResponse)
                .collect(Collectors.toList());
    }

    public UserProfileResponse toggleUserStatus(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        user.setEnabled(!user.isEnabled());
        User updatedUser = userRepository.save(user);

        return updatedUser.toUserProfileResponse();
    }

    public List<UserProfileResponse> getAllTeachers() {
        List<User> teachers = userRepository.findByRole(Role.TEACHER);
        return teachers.stream()
                .map(User::toUserProfileResponse)
                .collect(Collectors.toList());
    }

    public List<UserProfileResponse> searchTeachersByName(String query) {
        List<User> teachers = userRepository.searchTeachersByName(query);
        return teachers.stream()
                .map(User::toUserProfileResponse)
                .collect(Collectors.toList());
    }
    public Map<String, Object> registerBulkUsers(BulkUserRegistrationPayload payload) {
        List<Map<String, Object>> userResults = new ArrayList<>();
        int successCount = 0, failureCount = 0;

        for (BulkUserRegistrationPayload.UserDetails userDetails : payload.getUsers()) {
            Map<String, Object> userResult = new HashMap<>();
            userResult.put("email", userDetails.getEmail());

            try {
                if (userRepository.existsByEmail(userDetails.getEmail())) {
                    userResult.put("status", "failed");
                    userResult.put("message", "Already exists");
                    failureCount++;
                } else {
                    String role = userDetails.getRole().toUpperCase();

                    if (role.equals("STUDENT") || role.equals("TEACHER")) {
                        User newUser = new User();
                        newUser.setEmail(userDetails.getEmail());
                        newUser.setPassword(passwordEncoder.encode(userDetails.getPassword()));
                        newUser.setEnabled(true);
                        newUser.setApproved(false);
                        newUser.setProfileCompleted(false);
                        newUser.setRole(Role.valueOf(role));

                        userRepository.save(newUser);

                        emailService.sendPasswordResetEmail(userDetails.getEmail());

                        userResult.put("status", "success");
                        userResult.put("message", "Added");
                        successCount++;
                    } else {
                        userResult.put("status", "failed");
                        userResult.put("message", "Invalid Role");
                        failureCount++;
                    }
                }
            } catch (Exception e) {
                userResult.put("status", "failed");
                userResult.put("message", e.getMessage());
                failureCount++;
            }

            userResults.add(userResult);
        }

        Map<String, Object> result = new HashMap<>();
        result.put("results", userResults);
        result.put("successCount", successCount);
        result.put("failureCount", failureCount);
        result.put("message", "Bulk registration completed");
        return result;
    }

}
