package com.qlms.api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.qlms.api.model.Code;
import com.qlms.api.model.Topic;
import com.qlms.api.model.User;

public interface CodeRepository extends JpaRepository<Code, String> {
    List<Code> findAllByUserAndTopic(User user, Topic topic);

    List<Code> findAllByUser(User user);

    List<Code> findAllByTopic(Topic topic);
}