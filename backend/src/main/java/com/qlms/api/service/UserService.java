package com.qlms.api.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.qlms.api.model.Role;
import com.qlms.api.model.User;
import com.qlms.api.payload.UserUpdatePayload;
import com.qlms.api.repository.UserRepository;
import com.qlms.api.response.UserProfileResponse;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public UserProfileResponse getProfile(String email) {

        var user = userRepository.findByEmail(email)
                .orElseThrow(
                        () -> new RuntimeException("Invalid credentials"));

        return new UserProfileResponse(
                user.isEnabled(),
                user.getEmail(),
                user.getRole(),
                user.getName(),
                user.getImageURL(),
                user.isProfileCompleted(),
                user.isApproved());
    }

    public UserProfileResponse updateProfile(UserUpdatePayload payload, String email) {
        var user = userRepository.findByEmail(email)
                .orElseThrow(
                        () -> new RuntimeException("Invalid credentials"));

        user.setName(payload.getName());
        user.setImageURL(payload.getImageURL());
        user.setProfileCompleted(true);

        userRepository.save(user);

        return new UserProfileResponse(
                user.isEnabled(),
                user.getEmail(),
                user.getRole(),
                user.getName(),
                user.getImageURL(),
                user.isProfileCompleted(),
                user.isApproved());

    }

    public List<UserProfileResponse> getUsersList(boolean approved) {
        List<User> users = userRepository.findByApprovedAndRoleNot(approved, Role.ADMIN);

        return users.stream()
                .map(user -> new UserProfileResponse(
                        user.isEnabled(),
                        user.getEmail(),
                        user.getRole(),
                        user.getName(),
                        user.getImageURL(),
                        user.isProfileCompleted(),
                        user.isApproved()))
                .collect(Collectors.toList());
    }
public UserProfileResponse toggleUserStatus(String email) {
    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

    user.setEnabled(!user.isEnabled());
    User updatedUser = userRepository.save(user);


    return new UserProfileResponse(
        updatedUser.isEnabled(),
        updatedUser.getEmail(),
        updatedUser.getRole(),
        updatedUser.getName(),
        updatedUser.getImageURL(),
        updatedUser.isProfileCompleted(),
        updatedUser.isApproved()
    );
}

}
