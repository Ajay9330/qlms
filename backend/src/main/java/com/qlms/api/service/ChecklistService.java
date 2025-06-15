package com.qlms.api.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.qlms.api.model.Checklist;
import com.qlms.api.model.Course;
import com.qlms.api.model.User;
import com.qlms.api.payload.MarkCheckedPayload;
import com.qlms.api.model.Topic;
import com.qlms.api.repository.ChecklistRepository;
import com.qlms.api.repository.TopicRepository;
import com.qlms.api.repository.UserRepository;
import com.qlms.api.response.CreateCheckListResponse;
import com.qlms.api.response.GetListOfCheckLists;
import com.qlms.api.utils.JwtUtil;

import jakarta.servlet.http.HttpServletRequest;

@Service
public class ChecklistService {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private TopicRepository topicRepo;
    
    @Autowired
    private ChecklistRepository checklistRepo;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private TopicService topicService;

    @Autowired
    private CourseService courseService;

    public CreateCheckListResponse markChecked(MarkCheckedPayload payload, HttpServletRequest request) {

        User user = jwtUtil.getUserFromRequest(request);
        Topic topic = topicService.getTopic(payload.getTopicId());
        Course course = courseService.getCourse(payload.getCourseId());

        Checklist newCheckList = new Checklist();
        newCheckList.setTopic(topic);
        newCheckList.setUser(user);
        newCheckList.setCourse(course);

        checklistRepo.save(newCheckList);

        return new CreateCheckListResponse(201, newCheckList, "Successfully created...");
    }

    public CreateCheckListResponse markUnChecked(Long topicId, HttpServletRequest request) {

        User user = jwtUtil.getUserFromRequest(request);
        Topic topic = topicService.getTopic(topicId);

        Checklist checklist = checklistRepo.findByUserAndTopic(user, topic);

        checklistRepo.delete(checklist);

        return new CreateCheckListResponse(204, null, "Successfully deleted...");
    }

    public GetListOfCheckLists getCourseTopicStatuses(String courseId, HttpServletRequest request) {
        
        User user = jwtUtil.getUserFromRequest(request);
        Course course = courseService.getCourse(courseId);
        List<Checklist> result = checklistRepo.findAllByCourseAndUser(course, user);

        return new GetListOfCheckLists(200, result, "Successfully retrieved...");
    }

    
    public double calculateCompletionPercentage(Long userId, String courseId) {
        // Fetch the User by ID
        User user = userRepo.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
    
        Course course = courseService.getCourse(courseId);
    
        int totalTopics = topicRepo.countByCourse(course);
        if (totalTopics == 0) return 0.0;
    
        int checkedTopics = checklistRepo.countByUserAndCourse(user, course);
    
        return (checkedTopics * 100.0) / totalTopics;
    }
}
