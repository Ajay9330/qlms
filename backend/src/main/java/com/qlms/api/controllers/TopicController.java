package com.qlms.api.controllers;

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
import org.springframework.web.bind.annotation.RestController;

import com.qlms.api.model.Topic;
import com.qlms.api.payload.TopicCreatePayload;
import com.qlms.api.response.CreateTopicResponse;
import com.qlms.api.response.GetListOfTopics;
import com.qlms.api.service.TopicService;

@RestController
@RequestMapping("/api/topic")
public class TopicController {

    @Autowired
    private TopicService topicService;

    @PostMapping("/create")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public ResponseEntity<CreateTopicResponse> addTopic(@RequestBody TopicCreatePayload payload) {
        var response = topicService.createTopic(payload);
        return new ResponseEntity<CreateTopicResponse>(response, HttpStatus.CREATED);
    }

    @PutMapping("/update/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public ResponseEntity<CreateTopicResponse> updateTopic(@PathVariable Long id,
            @RequestBody TopicCreatePayload payload) {
        var response = topicService.updateTopic(id, payload);
        return new ResponseEntity<CreateTopicResponse>(response, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Topic> getTopic(@PathVariable Long id) {

        var response = topicService.getTopic(id);
        return new ResponseEntity<Topic>(response, HttpStatus.OK);
    }

    @GetMapping("/all/{courseId}")
    public ResponseEntity<GetListOfTopics> getTopicsByCourse(@PathVariable String courseId) {
        try {
            var response = topicService.getTopicsByCourse(courseId);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return new ResponseEntity<>(
                    new GetListOfTopics(404, null, e.getMessage()),
                    HttpStatus.NOT_FOUND);
        }
    }
}
