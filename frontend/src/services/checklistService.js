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
  getTeacherDashboardData: async () => {
    try {
      const response = await apiClient.get('/checklist/student-progress');
      // The response.data will be the array of student progress objects
      return response.data;
    } catch (error) {
      // Log the error and re-throw it so the component can handle it
      console.error("Error fetching teacher dashboard data:", error);
      throw new Error("Could not load dashboard data from the server.");
    }
  },
  
};

export default checklistService;
