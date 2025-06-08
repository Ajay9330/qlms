package com.qlms.api.response;

import com.qlms.api.model.Feedback;

public record CreateFeedbackResponse(int statusCode, Feedback feedback, String message) {
} 
