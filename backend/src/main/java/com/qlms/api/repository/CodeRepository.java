package com.qlms.api.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import com.qlms.api.model.Code;
import com.qlms.api.model.Topic;
import com.qlms.api.model.User;
import com.qlms.api.model.Role;

public interface CodeRepository extends JpaRepository<Code, String> {
    List<Code> findAllByUserAndTopic(User user, Topic topic);
    List<Code> findAllByUser(User user);
    List<Code> findAllByTopic(Topic topic);

    @Query("SELECT c FROM Code c WHERE c.user.role = :role")
    List<Code> findAllByUserRole(Role role);

    @Query("SELECT c FROM Code c WHERE c.user.role = :role AND c.topic = :topic")
    List<Code> findAllByUserRoleAndTopic(Role role, Topic topic);
}
