package com.qlms.api.response;

import java.util.List;

import com.qlms.api.model.Topic;

public record GetListOfTopics(int statusCode, List<Topic> topics, String message) {
} 
