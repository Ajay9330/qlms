import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

axios.defaults.withCredentials = true;

const authService = {
  login: async (email, password) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/auth/login`,
        {
          email,
          password,
        },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data ||
          error.message ||
          "Login failed. Please try again."
      );
    }
  },

  signup: async (email, password, role) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/auth/signup`,
        {
          email,
          password,
          role,
        },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data ||
          error.message ||
          "Signup failed. Please try again."
      );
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
      throw new Error(
        error.response?.data || error.message || "Token verification failed."
      );
    }
  },

  logout: async () => {
    try {
      await axios.post(`${API_BASE_URL}/auth/logout`);
    } catch (error) {
      throw new Error(
        error.response?.data ||
          error.message ||
          "Logout failed. Please try again."
      );
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/user/profile`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data || error.message || "Failed to fetch user details."
      );
      
    }
  },
  updateProfile: async (profileData) => {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/user/profile`,
        profileData,
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data ||
          error.message ||
          "Profile update failed. Please try again."
      );
    }
  },
};

export default authService;
