package com.qlms.api.controllers;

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

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/checklist")
public class CheckListController {
    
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


}
