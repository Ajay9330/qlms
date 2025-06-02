// src/services/authService.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const authService = {
  login: async (username, password) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        username,
        password,
      });
      return response.data;
    } catch (error) {
      console.error('Login failed:', error.response?.data || error.message);
      throw error;
    }
  },

  verifyToken: async (token) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Token verification failed:', error.response?.data || error.message);
      throw error;
    }
  },

  logout: () => {
<<<<<<< HEAD
    console.log("Client-side logout handled. Token removed from localStorage.");
  },
=======
    
    console.log("Client-side logout handled. Token removed from localStorage.");
  },

  getCurrentUser: async () => {
    try {
        const response = await axios.get(API_BASE_URL);
        return response.data;
    } catch (error) {
        console.error("Failed to fetch current user (cookie-based):", error.response?.data || error.message);
        return null;
    }
},
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
};

export default authService;