package com.qlms.api.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.qlms.api.repository.UserRepository;
import com.qlms.api.response.UserProfileResponse;
import com.qlms.api.payload.UserUpdatePayload;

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
                user.isApproved()
            );
    }

    public UserProfileResponse updateProfile(UserUpdatePayload payload, String email) {
        var user = userRepository.findByEmail(email)
                    .orElseThrow(
                        () -> new RuntimeException("Invalid credentials"));

        user.setName(payload.getName());
        user.setImageURL(payload.getImageURL());

        userRepository.save(user);

        return new UserProfileResponse(
                user.isEnabled(), 
                user.getEmail(), 
                user.getRole(), 
                user.getName(), 
                user.getImageURL(), 
                user.isProfileCompleted(),
                user.isApproved()
            );
        
    }

}
