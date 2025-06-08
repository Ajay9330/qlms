package com.qlms.api.response;

import java.util.List;
import com.qlms.api.model.Feedback;

public record GetFeedbacksResponse(int statusCode, List<Feedback> feedbacks, String message) {
} 
