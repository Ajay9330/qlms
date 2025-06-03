package com.qlms.api.payload;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor

public class StudentSignupPayload {
    private String email;
    private String password;
    private String role;
}
