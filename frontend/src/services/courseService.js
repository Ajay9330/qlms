import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api',
  withCredentials: true,
});

const courseService = {
  getAllCourses: async () => {
    try {
      const response = await apiClient.get('/course/all');
      return response.data;
    } catch (error) {
      console.error('Error fetching courses:', error.response?.data || error.message);
      throw error;
    }
  },

  getCourseById: async (id) => {
    try {
      const response = await apiClient.get(`/course/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching course ${id}:`, error.response?.data || error.message);
      throw error;
    }
  },

  createCourse: async (payload) => {
    try {
      const response = await apiClient.post('/course/create', payload);
      return response.data;
    } catch (error) {
      console.error('Error creating course:', error.response?.data || error.message);
      throw error;
    }
  },

  updateCourse: async (id, payload) => {
    try {
      const response = await apiClient.put(`/course/update/${id}`, payload);
      return response.data;
    } catch (error) {
      console.error(`Error updating course ${id}:`, error.response?.data || error.message);
      throw error;
    }
  },
};

export default courseService;
