package com.qlms.api.response;

import com.qlms.api.model.Course;

public record CreateCourseResponse(int statusCode, Course course, String message) {
    
}
