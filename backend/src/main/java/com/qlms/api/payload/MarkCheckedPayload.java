package com.qlms.api.payload;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MarkCheckedPayload {
    private String courseId;
    private Long topicId;
}
