package com.qlms.api.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.qlms.api.model.Role;
import com.qlms.api.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    boolean existsByRole(Role role);

    List<User> findByApprovedFalse();

    List<User> findByApprovedAndRoleNot(boolean approved, Role role);

    List<User> findByRole(Role role);

    @Query("SELECT u FROM User u WHERE LOWER(u.role) = 'teacher' AND LOWER(u.name) LIKE LOWER(CONCAT('%', :query, '%'))")
    List<User> searchTeachersByName(@Param("query") String query);
}
