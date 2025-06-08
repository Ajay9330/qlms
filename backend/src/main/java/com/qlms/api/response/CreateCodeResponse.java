package com.qlms.api.response;

import com.qlms.api.model.Code;

public record CreateCodeResponse(int statusCode, Code code, String message) {
}