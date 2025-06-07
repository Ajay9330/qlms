package com.qlms.api.model;

import java.time.LocalDateTime;

import com.qlms.api.response.UserProfileResponse;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private boolean enabled = true;

    @Column(unique = true)
    private String email;
    
    private String password;

    @Enumerated(EnumType.STRING)
    private Role role;
    
    @Column(nullable = false)
    private boolean approved = false;

    private String name;

    private String imageURL;

    private boolean profileCompleted;

    private LocalDateTime registrationDateTime;

    @PrePersist
    protected void onCreate() {
        this.registrationDateTime = LocalDateTime.now();
    }

    public UserProfileResponse toUserProfileResponse() {
        return new UserProfileResponse(
            this.id,
            this.enabled,
            this.email,
            this.role,
            this.name,
            this.imageURL,
            this.profileCompleted,
            this.approved,
            this.registrationDateTime
        );
    }
}
