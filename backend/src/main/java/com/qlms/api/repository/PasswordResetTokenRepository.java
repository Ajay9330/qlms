package com.qlms.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.qlms.api.model.PasswordResetToken;
import com.qlms.api.model.User;

public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, String> {
    PasswordResetToken findByToken(String token);
    void deleteByUser(User user);
}