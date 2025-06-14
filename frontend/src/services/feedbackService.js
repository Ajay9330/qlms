// src/services/feedbackService.js
import apiClient from "./apiClient"; // Your configured Axios instance

const feedbackService = {
  // Create a new feedback
  createFeedback: async (payload) => {
    // payload: { feedback, topicId, userId, ... }
    const response = await apiClient.post("/feedback/create", payload);
    return response.data;
  },

  // Update an existing feedback
  updateFeedback: async (payload) => {
    // payload: { id, feedback, topicId, userId, ... }
    const response = await apiClient.put("/feedback/update", payload);
    return response.data;
  },

  // Get a single feedback by its id
  getFeedbackById: async (id) => {
    const response = await apiClient.get(`/feedback/${id}`);
    return response.data;
  },

  // Get all feedbacks for a specific topic
  getFeedbacksByTopicId: async (topicId) => {
    const response = await apiClient.get(`/feedback/all/${topicId}`);
    // Your backend might return { feedbacks: [...] } or just an array
    return response.data;
  },

  // Get all feedbacks with optional filters (userId, topicId)
  getFeedbacks: async (filters = {}) => {
    // filters: { userId, topicId }
    const params = {};
    if (filters.userId) params.userId = filters.userId;
    if (filters.topicId) params.topicId = filters.topicId;
    const response = await apiClient.get("/feedback/all", { params });
    return response.data;
  },
  
};

export default feedbackService;
