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
        List<String> successfulEmails = new ArrayList<>();
        List<String> failedEmails = new ArrayList<>();

        for (BulkUserRegistrationPayload.UserDetails userDetails : payload.getUsers()) {
            try {
                if (userRepository.existsByEmail(userDetails.getEmail())) {
                    failedEmails.add(userDetails.getEmail() + " (Already exists)");
                    continue;
                }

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
                    successfulEmails.add(userDetails.getEmail());

                } else {
                    failedEmails.add(userDetails.getEmail() + " (Invalid Role) ");
                }

            } catch (Exception e) {
                failedEmails.add(userDetails.getEmail() + " (" + e.getMessage() + ")");
            }
        }

        Map<String, Object> result = new HashMap<>();
        result.put("statusCode", 201);
        result.put("message", "Bulk registration completed");
        result.put("successCount", successfulEmails.size());
        result.put("failureCount", failedEmails.size());
        result.put("successfulEmails", successfulEmails);
        result.put("failedEmails", failedEmails);

        return result;
    }
}
