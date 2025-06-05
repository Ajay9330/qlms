package com.qlms.api.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.qlms.api.service.CourseService;
import org.springframework.http.HttpStatus;

import com.qlms.api.model.Course;
import com.qlms.api.payload.CourseCreatePayload;
import com.qlms.api.response.CreateCourseResponse;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;


@RestController
@RequestMapping("/api/course")
public class CourseController {

    @Autowired
    private CourseService courseService;

    @PostMapping("/create")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CreateCourseResponse> addCourse(@RequestBody CourseCreatePayload payload) {
        var response = courseService.creatCourse(payload);
        return new ResponseEntity<CreateCourseResponse>(response, HttpStatus.OK);
    }

    @PutMapping("/update/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CreateCourseResponse> updateCourse(@PathVariable String id, @RequestBody CourseCreatePayload payload) {
        var response = courseService.updateCourse(id, payload);
        return new ResponseEntity<CreateCourseResponse>(response, HttpStatus.OK);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourse(@PathVariable String id) {

        var response = courseService.getCourse(id);
        return new ResponseEntity<Course>(response, HttpStatus.OK);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Course>> getAllCourses() {

        var response = courseService.getAllCourses();
        return new ResponseEntity<List<Course>>(response, HttpStatus.OK);
    }
}
