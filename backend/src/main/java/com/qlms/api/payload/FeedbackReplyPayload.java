package com.qlms.api.payload;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class FeedbackReplyPayload {
    
    private String reply;

    private Long teacherId;
}
