package com.qlms.api.payload;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BulkUserRegistrationPayload {
    private List<UserDetails> users;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UserDetails {
        private String email;
        private String password;
        private String role;
    }
}