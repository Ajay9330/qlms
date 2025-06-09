// src/services/topicService.js
import apiClient from "./apiClient"; // your axios instance with baseURL

const topicService = {
  getTopicsByCourseId: async (courseId) => {
    const response = await apiClient.get(`/topic/all/${courseId}`);
    return response.data;
  },

  getTopicById: async (topicId) => {
    const response = await apiClient.get(`/topic/${topicId}`);
    return response.data;
  },

  createTopic: async (payload) => {
    const response = await apiClient.post(`/topic/create`, payload);
    return response.data;
  },

  updateTopic: async (id, payload) => {
    const response = await apiClient.put(`/topic/update/${id}`, payload);
    return response.data;
  },
};

export default topicService;
