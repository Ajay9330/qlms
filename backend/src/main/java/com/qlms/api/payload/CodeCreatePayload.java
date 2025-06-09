package com.qlms.api.payload;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CodeCreatePayload {
    private String codeSnippet;
    private String language;
    private String description;
    private Long topicId;
    private Long userId;
}