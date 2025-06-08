package com.qlms.api.service;

import java.util.Date;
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
import com.qlms.api.response.CreateFeedbackResponse;
import com.qlms.api.response.GetFeedbacksResponse;
import com.qlms.api.utils.JwtUtil;

import jakarta.servlet.http.HttpServletRequest;

@Service
public class FeedbackService {
    
    @Autowired
    private FeedbackRepository feedbackRepo;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private TopicService topicService;

    public CreateFeedbackResponse createFeedback(Long topicId, FeedbackCreatePayload payload, HttpServletRequest request) {

        Topic topic = topicService.getTopic(topicId);
        User user = jwtUtil.getUserFromRequest(request);

        Feedback newFeedback = new Feedback();
        newFeedback.setRating(payload.getRating());
        newFeedback.setFeedbackDate(new Date());
        newFeedback.setTopic(topic);
        newFeedback.setUser(user);
        newFeedback.setReply("");

        return new CreateFeedbackResponse(201, newFeedback, "Feedback added successfully...");
    }

    public CreateFeedbackResponse updateFeedback(String feedbackId, FeedbackCreatePayload payload, HttpServletRequest request) {

        Feedback existingFeedback = this.getFeedback(feedbackId);
        
        if(!existingFeedback.getReply().toString().equals("")) {
            return new CreateFeedbackResponse(400, null, "you cannot edit replied feedback...");
        }

        User user = jwtUtil.getUserFromRequest(request);

        if(existingFeedback.getUser().getId() != user.getId()) {
            return new CreateFeedbackResponse(403, null,"Not a valid user to edit feedback...");
        }

        existingFeedback.setFeedback(payload.getFeedback());
        existingFeedback.setRating(payload.getRating());

        feedbackRepo.save(existingFeedback);

        return new CreateFeedbackResponse(200, existingFeedback,"New feedback Added successfully");
    }

    public Feedback getFeedback(String feedbackId) {
        return feedbackRepo.findById(feedbackId).orElseThrow(
                        () -> new RuntimeException("Feedback doesn't exist.."));
    }

    public CreateFeedbackResponse getFeedbackOfUser(Long topicId, HttpServletRequest request) {

        User user = jwtUtil.getUserFromRequest(request);

        Topic topic = topicService.getTopic(topicId);

        Feedback feedback = feedbackRepo.findByUserAndTopic(user, topic);

        return new CreateFeedbackResponse(200, feedback, "Retrieved successfully...");
    }


    public CreateFeedbackResponse replyToFeedback(String feedbackId, FeedbackReplyPayload payload) {

        Feedback existingFeedback = this.getFeedback(feedbackId);
        Topic topic = existingFeedback.getTopic();
        Course course = topic.getCourse();
        User teacher  = course.getTeacher();

        if(teacher.getId() != payload.getTeacherId()) {
            return new CreateFeedbackResponse(403, null, "Not valid user to reply...");
        }

        existingFeedback.setReply(payload.getReply());
        feedbackRepo.save(existingFeedback);

        return new CreateFeedbackResponse(200, existingFeedback, "Replied successfully...");
    }

    public GetFeedbacksResponse getAllFeedbacksForTeacher(Long topicId, HttpServletRequest request) {

        User user = jwtUtil.getUserFromRequest(request);
        List<Feedback> feedbacks = feedbackRepo.findAllByUser(user);

        return new GetFeedbacksResponse(200, feedbacks, "Successfully retrived...");
    }

}
