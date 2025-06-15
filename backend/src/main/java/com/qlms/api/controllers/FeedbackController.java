package com.qlms.api.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.qlms.api.model.Feedback;
import com.qlms.api.payload.FeedbackCreatePayload;
import com.qlms.api.payload.FeedbackReplyPayload;
import com.qlms.api.response.CreateFeedbackResponse;
import com.qlms.api.response.GetFeedbacksResponse;
import com.qlms.api.service.FeedbackService;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {
    
    @Autowired
    private FeedbackService feedbackService;

    @PreAuthorize("hasRole('STUDENT')")
    @PostMapping("/create/{topicId}")
    public ResponseEntity<CreateFeedbackResponse> addFeedback(@PathVariable Long topicId, @RequestBody FeedbackCreatePayload payload, HttpServletRequest request) {
        var response = feedbackService.createFeedback(topicId, payload, request);
        return new ResponseEntity<CreateFeedbackResponse>(response, HttpStatus.CREATED);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<CreateFeedbackResponse> updateFeedback(@PathVariable String id, @RequestBody FeedbackCreatePayload payload, HttpServletRequest request) {
        var response = feedbackService.updateFeedback(id, payload, request);
        return new ResponseEntity<CreateFeedbackResponse>(response, HttpStatus.OK);
    }
    
    @GetMapping("/{topicId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<CreateFeedbackResponse> getFeedbackForStudent(@PathVariable Long topicId, HttpServletRequest request) {
        var response = feedbackService.getFeedbackOfUser(topicId, request);
        return new ResponseEntity<CreateFeedbackResponse>(response, HttpStatus.OK);
    }

    @PutMapping("/reply/{id}")
    public ResponseEntity<CreateFeedbackResponse> replyToFeedback(
            @PathVariable String id,
            @RequestBody FeedbackReplyPayload payload,
            HttpServletRequest request) {
        var response = feedbackService.replyToFeedback(id, payload, request);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
    

    @GetMapping("/all/{topicId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<GetFeedbacksResponse> getAllFeedbacks(@PathVariable Long topicId, HttpServletRequest request) {
        var response = feedbackService.getAllFeedbacksForTeacher(topicId, request);
        return new ResponseEntity<GetFeedbacksResponse>(response, HttpStatus.OK);
    }
   
@GetMapping("/my")
public ResponseEntity<GetFeedbacksResponse> getFeedbacksForCurrentUser(
        @RequestParam(required = false) Long topicId,
        @RequestParam(required = false) String courseId,
        HttpServletRequest request) {
    List<Feedback> feedbacks = feedbackService.getAllFeedbacksForCurrentUser(request, topicId, courseId);
    GetFeedbacksResponse response = new GetFeedbacksResponse(
        HttpStatus.OK.value(),
        feedbacks,
        "Feedbacks fetched successfully"
    );
    return new ResponseEntity<>(response, HttpStatus.OK);
}

}
