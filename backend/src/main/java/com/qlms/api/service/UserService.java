package com.qlms.api.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.qlms.api.repository.UserRepository;
import com.qlms.api.response.UserProfileResponse;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public UserProfileResponse getProfile(String email) {

        var user = userRepository.findByEmail(email).orElseThrow();

        return new UserProfileResponse(
                user.isEnabled(), 
                user.getEmail(), 
                user.getRole(), 
                user.getName(), 
                user.getImageURL(), 
                user.isProfileCompleted()
            );
    }

}
