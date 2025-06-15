package com.qlms.api.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.qlms.api.model.Course;
import com.qlms.api.model.Feedback;
import com.qlms.api.model.Topic;
import com.qlms.api.model.User;
import com.qlms.api.payload.FeedbackCreatePayload;
import com.qlms.api.payload.FeedbackReplyPayload;
import com.qlms.api.repository.FeedbackRepository;
import com.qlms.api.repository.UserRepository;
import com.qlms.api.response.CreateFeedbackResponse;
import com.qlms.api.response.GetFeedbacksResponse;
import com.qlms.api.utils.JwtUtil;

import jakarta.servlet.http.HttpServletRequest;

@Service
public class FeedbackService {
    
    @Autowired
    private FeedbackRepository feedbackRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private TopicService topicService;

    public CreateFeedbackResponse createFeedback(Long topicId, FeedbackCreatePayload payload, HttpServletRequest request) {
        Topic topic = topicService.getTopic(topicId);
        User user = jwtUtil.getUserFromRequest(request);

        Feedback newFeedback = new Feedback();
        newFeedback.setFeedback(payload.getFeedback());
        newFeedback.setRating(payload.getRating());
        newFeedback.setTopic(topic);
        newFeedback.setUser(user);
        newFeedback.setReply("");
        // createdAt will be set automatically by @CreationTimestamp

        feedbackRepo.save(newFeedback);

        return new CreateFeedbackResponse(201, newFeedback, "Feedback added successfully...");
    }

    public CreateFeedbackResponse updateFeedback(String feedbackId, FeedbackCreatePayload payload, HttpServletRequest request) {
        Feedback existingFeedback = this.getFeedback(feedbackId);

        if (existingFeedback.getReply() != null && !existingFeedback.getReply().isEmpty()) {
            return new CreateFeedbackResponse(400, null, "You cannot edit replied feedback...");
        }

        User user = jwtUtil.getUserFromRequest(request);

        if (!existingFeedback.getUser().getId().equals(user.getId())) {
            return new CreateFeedbackResponse(403, null, "Not a valid user to edit feedback...");
        }

        existingFeedback.setFeedback(payload.getFeedback());
        existingFeedback.setRating(payload.getRating());

        feedbackRepo.save(existingFeedback);

        return new CreateFeedbackResponse(200, existingFeedback, "Feedback updated successfully");
    }

    public Feedback getFeedback(String feedbackId) {
        return feedbackRepo.findById(feedbackId)
                .orElseThrow(() -> new RuntimeException("Feedback doesn't exist.."));
    }

    public CreateFeedbackResponse getFeedbackOfUser(Long topicId, HttpServletRequest request) {
        User user = jwtUtil.getUserFromRequest(request);
        Topic topic = topicService.getTopic(topicId);

        Feedback feedback = feedbackRepo.findByUserAndTopic(user, topic);

        return new CreateFeedbackResponse(200, feedback, "Retrieved successfully...");
    }

    public CreateFeedbackResponse replyToFeedback(String feedbackId, FeedbackReplyPayload payload, HttpServletRequest request) {
        Feedback existingFeedback = this.getFeedback(feedbackId);
        Topic topic = existingFeedback.getTopic();
        Course course = topic.getCourse();
        User teacher = course.getTeacher();
    
        // Get the user (teacher) from the JWT token in the request
        User currentUser = jwtUtil.getUserFromRequest(request);
    
        // Check if the current user is the teacher for this course
        if (!teacher.getId().equals(currentUser.getId())) {
            return new CreateFeedbackResponse(403, null, "Not valid user to reply...");
        }
    
        existingFeedback.setReply(payload.getReply());
        existingFeedback.setRepliedAt(LocalDateTime.now());
        feedbackRepo.save(existingFeedback);
    
        return new CreateFeedbackResponse(200, existingFeedback, "Replied successfully...");
    }
    


    public GetFeedbacksResponse getAllFeedbacksForTeacher(Long topicId, HttpServletRequest request) {
        User user = jwtUtil.getUserFromRequest(request);
        List<Feedback> feedbacks = feedbackRepo.findAllByUser(user);

        return new GetFeedbacksResponse(200, feedbacks, "Successfully retrieved...");
    }

    public List<Feedback> getAllFeedbacksForCurrentUser(HttpServletRequest request, Long topicId, String courseId) {
        String accessToken = jwtUtil.getAccessTokenFromRequest(request);
        String email = jwtUtil.extractEmail(accessToken);
        User user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        String roleName = user.getRole().name(); 
    
        List<Feedback> feedbacks;
    
        if ("TEACHER".equalsIgnoreCase(roleName)) {
            feedbacks = feedbackRepo.findAllByTeacherId(user.getId());
        } else if ("STUDENT".equalsIgnoreCase(roleName)) {
            feedbacks = feedbackRepo.findAllByUser(user);
        } else {
            throw new RuntimeException("Unsupported role: " + roleName);
        }
    
        // Filter by topicId if provided
        if (topicId != null) {
            feedbacks = feedbacks.stream()
                .filter(fb -> fb.getTopic() != null && fb.getTopic().getId().equals(topicId))
                .toList();
        }
    
    
        return feedbacks;
    }    
    
}
