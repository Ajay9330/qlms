package com.qlms.api.controllers;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.qlms.api.payload.MarkCheckedPayload;
import com.qlms.api.response.CreateCheckListResponse;
import com.qlms.api.response.GetListOfCheckLists;
import com.qlms.api.service.ChecklistService;
import com.qlms.api.utils.JwtUtil;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/checklist")
public class CheckListController {
    
    @Autowired 
    private JwtUtil jwtUtil;

    @Autowired
    private ChecklistService checklistService;


    @PostMapping("/create")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<CreateCheckListResponse> markChecked(@RequestBody MarkCheckedPayload payload, HttpServletRequest request) {
        var response = checklistService.markChecked(payload, request);
        return new ResponseEntity<CreateCheckListResponse>(response, HttpStatus.CREATED);
    }

    @DeleteMapping("/{topicId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<CreateCheckListResponse> markUnChecked(@PathVariable Long topicId, HttpServletRequest request) {
        var response = checklistService.markUnChecked(topicId, request);
        return new ResponseEntity<CreateCheckListResponse>(response, HttpStatus.OK);
    }
    
    @GetMapping("/{courseId}")
    public ResponseEntity<GetListOfCheckLists> getCourseTopicStatuses(@PathVariable String courseId, HttpServletRequest request) {

        var response = checklistService.getCourseTopicStatuses(courseId, request);
        return new ResponseEntity<GetListOfCheckLists>(response, HttpStatus.OK);
    }

    @GetMapping("/completion-percentage/{courseId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<Map<String, Object>> getCourseCompletionPercentage(
            @PathVariable String courseId,
            HttpServletRequest request) {

        // Get the user ID from the JWT/request
        Long userId = jwtUtil.getUserFromRequest(request).getId();

        double percentage = checklistService.calculateCompletionPercentage(userId, courseId);

        Map<String, Object> response = new HashMap<>();
        response.put("courseId", courseId);
        response.put("userId", userId);
        response.put("completionPercentage", percentage);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/student-progress")
    public List<Map<String, Object>> getAllStudentProgress() {
        return checklistService.getAllStudentProgress();
    }
}
