package com.qlms.api.repository;

import com.qlms.api.model.Feedback;
import com.qlms.api.model.Topic;
import com.qlms.api.model.User;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface FeedbackRepository extends JpaRepository<Feedback, String>{

    Feedback findByUserAndTopic(User user, Topic topic);

    List<Feedback> findAllByUser(User user);
}
