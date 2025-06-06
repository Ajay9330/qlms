package com.qlms.api.payload;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class  NoteCreatePayload {
    
    private String note;
    private String title;
    private Long topicId;
    private Long userId;

}
