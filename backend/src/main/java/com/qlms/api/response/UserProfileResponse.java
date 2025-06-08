package com.qlms.api.response;

import java.time.LocalDate;

import com.qlms.api.model.Role;



public record UserProfileResponse(
    boolean enabled,
    String email,
    Role role, 
    String name,
    String imageUrl,
    boolean isProfileCompleted,
    boolean isApproved,
    LocalDate registrationDate
) {}