// src/services/codeService.js
import apiClient from "./apiClient"; // Your axios instance

const codeService = {
  // Create a new code snippet
  createCode: async (payload) => {
    const response = await apiClient.post("/code/create", payload);
    return response.data;
  },

  // Update an existing code snippet
  updateCode: async (payload) => {
    // No id in URL, id should be in payload
    const response = await apiClient.put("/code/update", payload);
    return response.data;
  },

  // Get a single code snippet by its id
  getCodeById: async (id) => {
    const response = await apiClient.get(`/code/${id}`);
    return response.data;
  },

  // Get all codes for a specific topic
  getCodesByTopicId: async (topicId) => {
    const response = await apiClient.get(`/code/all/${topicId}`);
    return response.data;
  },

  // Get all codes with optional filters (userId, topicId)
  getCodes: async (filters = {}) => {
    // filters: { userId, topicId }
    const params = {};
    if (filters.userId) params.userId = filters.userId;
    if (filters.topicId) params.topicId = filters.topicId;
    const response = await apiClient.get("/code/all", { params });
    return response.data;
  },
};

export default codeService;
