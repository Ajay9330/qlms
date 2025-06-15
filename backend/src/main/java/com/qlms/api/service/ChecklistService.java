package com.qlms.api.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.qlms.api.model.Checklist;
import com.qlms.api.model.Course;
import com.qlms.api.model.Role;
import com.qlms.api.model.User;
import com.qlms.api.payload.MarkCheckedPayload;
import com.qlms.api.model.Topic;
import com.qlms.api.repository.ChecklistRepository;
import com.qlms.api.repository.CourseRepository;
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
    private CourseRepository courseRepo;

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

    public List<Map<String, Object>> getAllStudentProgress() {
        // 1. Fetch all users with the role of STUDENT
        List<User> allStudents = userRepo.findByRole(Role.STUDENT);
        
        // 2. Fetch all available courses once to avoid N+1 queries for courses
        List<Course> allCourses = courseRepo.findAll();

        // 3. This is the main list that will be returned as the JSON response
        List<Map<String, Object>> responseList = new ArrayList<>();

        // 4. Iterate over each student to build their individual progress report
        for (User student : allStudents) {
            Map<String, Object> studentProgressMap = new HashMap<>();
            studentProgressMap.put("studentId", student.getId());
            studentProgressMap.put("studentName", student.getName());
            studentProgressMap.put("studentEmail", student.getEmail());

            // 5. For each student, calculate their progress in every available course
            List<Map<String, Object>> courseProgressList = allCourses.stream()
                .map(course -> {
                    // Reuse the existing calculation logic
                    double percentage = calculateCompletionPercentage(student.getId(), course.getId());
                    
                    // Create a map for this specific course's progress
                    Map<String, Object> courseProgressMap = new HashMap<>();
                    courseProgressMap.put("courseId", course.getId());
                    courseProgressMap.put("courseTitle", course.getTitle());
                    courseProgressMap.put("completionPercentage", percentage);
                    
                    return courseProgressMap;
                })
                .collect(Collectors.toList());

            studentProgressMap.put("courses", courseProgressList);
            responseList.add(studentProgressMap);
        }

        return responseList;
    }

}
