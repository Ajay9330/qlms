package com.qlms.api.payload;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class CourseCreatePayload {

    private String title;
    private String description;
    private Long teacherId;
    private String imageUrl;
}
