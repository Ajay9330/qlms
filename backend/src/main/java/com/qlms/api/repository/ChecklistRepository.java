package com.qlms.api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.qlms.api.model.Checklist;
import com.qlms.api.model.ChecklistId;
import com.qlms.api.model.Course;
import com.qlms.api.model.Topic;
import com.qlms.api.model.User;

public interface ChecklistRepository extends JpaRepository<Checklist, ChecklistId> {

    Checklist findByUserAndTopic(User user, Topic topic);
    List<Checklist> findAllByCourseAndUser(Course course, User user);
    int countByUserAndCourse(User user, Course course);
    
}