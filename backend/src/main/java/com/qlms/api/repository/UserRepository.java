package com.qlms.api.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.qlms.api.model.Role;
import com.qlms.api.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    boolean existsByRole(Role role);

    List<User> findByApprovedFalse();

    List<User> findByApprovedAndRoleNot(boolean approved, Role role);

}
