package com.qlms.api.response;

import com.qlms.api.model.Topic;

public record CreateTopicResponse(int statusCode, Topic topic, String message) {

} 
