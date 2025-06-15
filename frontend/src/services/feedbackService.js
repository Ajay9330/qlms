// src/services/feedbackService.js

import apiClient from "./apiClient"; // Your configured Axios instance

const feedbackService = {
  // Create feedback for a topic (POST /feedback/create/{topicId})
  createFeedback: async (topicId, payload) => {
    const response = await apiClient.post(`/feedback/create/${topicId}`, payload);
    return response.data;
  },

  // Update feedback by id (PUT /feedback/update/{id})
  updateFeedback: async (id, payload) => {
    const response = await apiClient.put(`/feedback/update/${id}`, payload);
    return response.data;
  },

  // Get feedback for student for a topic (GET /feedback/{topicId})
  getFeedbackForStudent: async (topicId) => {
    const response = await apiClient.get(`/feedback/${topicId}`);
    return response.data;
  },

  // Reply to feedback (PUT /feedback/reply/{id})
  replyToFeedback: async (id, payload) => {
    // payload: { reply: "Your reply here" }
    const response = await apiClient.put(`/feedback/reply/${id}`, payload);
    return response.data;
  },

  // Get all feedbacks for a topic (for teacher) (GET /feedback/all/{topicId})
  getAllFeedbacks: async (topicId) => {
    const response = await apiClient.get(`/feedback/all/${topicId}`);
    return response.data;
  },

  // Get all feedbacks for current user (teacher) with optional filters (GET /feedback/my)
  getFeedbacksForCurrentUser: async (filters = {}) => {
    // filters: { topicId, courseId }
    const params = {};
    if (filters.topicId) params.topicId = filters.topicId;
    if (filters.courseId) params.courseId = filters.courseId;
    const response = await apiClient.get("/feedback/my", { params });
    return response.data;
  },
};

export default feedbackService;
