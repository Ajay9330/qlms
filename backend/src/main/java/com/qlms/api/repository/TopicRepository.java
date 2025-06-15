package com.qlms.api.repository;

import com.qlms.api.model.Course;
import com.qlms.api.model.Topic;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface TopicRepository extends JpaRepository<Topic, Long>{
    
    List<Topic> findAllByCourse(Course course);
    int countByCourse(Course course);
}
