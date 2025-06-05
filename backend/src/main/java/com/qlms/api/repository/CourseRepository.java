package com.qlms.api.repository;

import com.qlms.api.model.Course;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseRepository extends JpaRepository<Course, String>{
    
}
