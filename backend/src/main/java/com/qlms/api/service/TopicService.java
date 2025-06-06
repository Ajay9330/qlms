package com.qlms.api.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.qlms.api.model.Course;
import com.qlms.api.model.Topic;
import com.qlms.api.payload.TopicCreatePayload;
import com.qlms.api.repository.TopicRepository;
import com.qlms.api.response.CreateTopicResponse;
import com.qlms.api.response.GetListOfTopics;

@Service
public class TopicService {
    
    @Autowired
    private TopicRepository topicRepo;

    @Autowired
    private CourseService courseService;

    public CreateTopicResponse createTopic(TopicCreatePayload payload) {

        Course course = courseService.getCourse(payload.getCourseId());

        Topic newTopic = new Topic();

        newTopic.setContent(payload.getContent());
        newTopic.setName(payload.getName());
        newTopic.setCourse(course);

        topicRepo.save(newTopic);

        return new CreateTopicResponse(201, newTopic, "Topic Added Successfully...");
    }

    public Topic getTopic(Long topicId) {
        return topicRepo.findById(topicId).orElseThrow(
                        () -> new RuntimeException("Topic doesn't exist.."));
    }

    public CreateTopicResponse updateTopic(Long topicId, TopicCreatePayload payload) {

        Topic existingTopic = topicRepo.findById(topicId).orElseThrow(
                        () -> new RuntimeException("Topic doesn't exist.."));

        existingTopic.setContent(payload.getContent());
        existingTopic.setName(payload.getName());

        topicRepo.save(existingTopic);

        return new CreateTopicResponse(201, existingTopic, "Topic Updated Successfully...");
    }

    public GetListOfTopics getTopics(String courseId) {

        Course course = courseService.getCourse(courseId);

        List<Topic> topics = topicRepo.findAllByCourse(course);

        return new GetListOfTopics(200, topics, "Retrieved successfully...");
    }
}
