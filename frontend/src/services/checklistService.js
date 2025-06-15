// src/services/checklistService.js
import apiClient from "./apiClient"; // Your configured Axios instance

const checklistService = {
  // Mark a topic as checked (creates checklist entry)
  markChecked: async (payload) => {
    // payload: { topicId, courseId }
    const response = await apiClient.post("/checklist/create", payload);
    return response.data;
  },

  // Mark a topic as unchecked (deletes checklist entry)
  markUnChecked: async (topicId) => {
    const response = await apiClient.delete(`/checklist/${topicId}`);
    return response.data;
  },

  // Get checklist statuses for all topics in a course
  getCourseTopicStatuses: async (courseId) => {
    const response = await apiClient.get(`/checklist/${courseId}`);
    return response.data;
  },

  // Get count of checked topics for a course
  getCheckedCount: async (courseId) => {
    const response = await apiClient.get(`/checklist/${courseId}`);
    // Suppose your backend returns { checkedTopicIds: [1,2,3] }
    if (response.data && Array.isArray(response.data.checkedTopicIds)) {
      return response.data.checkedTopicIds.length;
    }
    return 0;
  },
  getCourseCompletionPercentage: async (courseId) => {
    const response = await apiClient.get(`/checklist/completion-percentage/${courseId}`);
    return response.data;
  },
};

export default checklistService;
