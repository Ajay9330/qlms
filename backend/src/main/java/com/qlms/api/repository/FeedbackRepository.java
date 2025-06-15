package com.qlms.api.repository;

import com.qlms.api.model.Feedback;
import com.qlms.api.model.Topic;
import com.qlms.api.model.User;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface FeedbackRepository extends JpaRepository<Feedback, String>{

    Feedback findByUserAndTopic(User user, Topic topic);

    List<Feedback> findAllByUser(User user);
    
    @Query("SELECT f FROM Feedback f WHERE f.topic.course.teacher.id = :teacherId ORDER BY f.createdAt DESC")
    List<Feedback> findAllByTeacherId(Long teacherId);
    
    
}
