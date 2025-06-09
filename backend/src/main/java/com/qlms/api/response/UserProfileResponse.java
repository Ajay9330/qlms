package com.qlms.api.response;


import com.qlms.api.model.Role;
import java.time.LocalDateTime;

public record UserProfileResponse(
    Long id,
    boolean enabled,
    String email,
    Role role,
    String name,
    String imageURL,
    boolean profileCompleted,
    boolean approved,
    LocalDateTime registrationDateTime
) {}
