package com.qlms.api.payload;

import lombok.Data;

@Data
public class ResetPasswordPayload {
    private String token;
    private String newPassword;
}