package com.qlms.api.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.qlms.api.model.Course;
import com.qlms.api.model.User;
import com.qlms.api.payload.CourseCreatePayload;
import com.qlms.api.repository.CourseRepository;
import com.qlms.api.repository.UserRepository;
import com.qlms.api.response.CreateCourseResponse;

@Service
public class CourseService {
    
    @Autowired
    private CourseRepository courseRepo;

    @Autowired
    private UserRepository userRepo;

    public CreateCourseResponse creatCourse(CourseCreatePayload payload) {
        
        Course newCourse = new Course();
        newCourse.setTitle(payload.getTitle());
        newCourse.setDescription(payload.getDescription());
        newCourse.setImageUrl(payload.getImageUrl());

        User teacher = userRepo.findById(payload.getTeacherId()).orElseThrow(
            () -> new RuntimeException("Invalid teacher")
        );

        if(!teacher.getRole().toString().toUpperCase().equals("TEACHER")) {
            return new CreateCourseResponse(403, null, "Not a Valid Teacher Id");
        }

        newCourse.setTeacher(teacher);
        courseRepo.save(newCourse);

        return new CreateCourseResponse(201, newCourse, "Course Added");

    }

    public Course getCourse(String id) {
       var existingCourse = courseRepo.findById(id)
                    .orElseThrow(
                        () -> new RuntimeException("Invalid credentials"));

        return existingCourse;
    }

    public List<Course> getAllCourses() {

       var existingCourses = courseRepo.findAll();
        return existingCourses;
    }

    public CreateCourseResponse updateCourse(String id, CourseCreatePayload payload) {

        var existingCourse = courseRepo.findById(id)
                    .orElseThrow(
                        () -> new RuntimeException("Invalid credentials"));
    
        existingCourse.setTitle(payload.getTitle());
        existingCourse.setDescription(payload.getDescription());
        existingCourse.setImageUrl(payload.getImageUrl());

        User teacher = userRepo.findById(payload.getTeacherId()).orElseThrow(
            () -> new RuntimeException("Invalid teacher")
        );

        if(!teacher.getRole().toString().toUpperCase().equals("TEACHER")) {
            return new CreateCourseResponse(403, null, "Not a Valid Teacher Id");
        }

        existingCourse.setTeacher(teacher);
        courseRepo.save(existingCourse);

        return new CreateCourseResponse(200, existingCourse, "Course Updated Successfully");
        
    }

    
}
