// src/api/authService.js
import apiClient from "./apiClient";

const authService = {
  login: async (email, password) => {
    try {
      const response = await apiClient.post("/auth/login", { email, password });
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
      const response = await apiClient.post("/auth/signup", {
        email,
        password,
        role,
      });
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
      const response = await apiClient.get("/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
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
      await apiClient.post("/auth/logout");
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
      const response = await apiClient.get("/user/profile");
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data || error.message || "Failed to fetch user details."
      );
    }
  },

  updateProfile: async (profileData) => {
    try {
      const response = await apiClient.put("/user/profile", profileData);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data ||
          error.message ||
          "Profile update failed. Please try again."
      );
    }
  },
  // --- Add this function below ---
  resetPassword: async (newPassword, token) => {
    try {
      const payload = { newPassword, token };
      const response = await apiClient.post("/auth/reset-password", payload);
      return response.data.message || "Password reset successfully";
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          error.response?.data ||
          error.message ||
          "Password reset failed. Please try again."
      );
    }
  },
};

export default authService;
