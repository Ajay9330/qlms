import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  userId: null,
  userEmail: null,
  name: null,
  imageUrl: null,
  isProfileCompleted: false,
  enabled: false,
  isApproved: false,
  isLoading: false,
  errorMessage: null,
  successMessage: null,
  infoMessage: null,
  role: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginRequest: (state) => {
      state.isLoading = true;
      state.errorMessage = null;
      state.successMessage = null;
      state.infoMessage = null;
    },
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.userId = action.payload.id;
      state.userEmail = action.payload.email;
      state.name = action.payload.name;
      state.imageUrl = action.payload.imageUrl || null;
      state.isProfileCompleted = action.payload.isProfileCompleted;
      state.enabled = action.payload.enabled;
      state.isApproved = action.payload.isApproved;
      state.isLoading = false;
      state.errorMessage = null;
      state.successMessage = action.payload.message || "Login successful!";
      state.infoMessage = null;
      state.role = action.payload.role.toLowerCase();
    },
    loginFailure: (state, action) => {
      state.isLoading = false;
      state.errorMessage = action.payload;
      state.isAuthenticated = false;
      state.userId = null;
      state.userEmail = null;
      state.name = null;
      state.imageUrl = null;
      state.isProfileCompleted = false;
      state.enabled = false;
      state.isApproved = false;
      state.successMessage = null;
      state.infoMessage = null;
      state.role = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.userId = null;
      state.userEmail = null;
      state.name = null;
      state.imageUrl = null;
      state.isProfileCompleted = false;
      state.enabled = false;
      state.isApproved = false;
      state.isLoading = false;
      state.errorMessage = null;
      state.successMessage = null;
      state.infoMessage = "You have been logged out.";
      state.role = null;
    },
    profileCompleted: (state) => {
      state.isProfileCompleted = true;
    },
    updateUserProfile: (state, action) => {
      if (state.isAuthenticated) {
        if (action.payload.userEmail !== undefined) {
          state.userEmail = action.payload.userEmail;
        }
        if (action.payload.name !== undefined) {
          state.name = action.payload.name;
        }
        if (action.payload.imageUrl !== undefined) {
          state.imageUrl = action.payload.imageUrl;
        }
        if (typeof action.payload.isProfileCompleted === 'boolean') {
          state.isProfileCompleted = action.payload.isProfileCompleted;
        }
        if (action.payload.role !== undefined) {
          state.role = action.payload.role.toLowerCase();
        }
        if (typeof action.payload.enabled === 'boolean') {
          state.enabled = action.payload.enabled;
        }
        if (typeof action.payload.isApproved === 'boolean') {
          state.isApproved = action.payload.isApproved;
        }
      }
    },
    setUserStatus: (state, action) => {
      if (action.payload.enabled !== undefined) {
        state.enabled = action.payload.enabled;
      }
      if (action.payload.isApproved !== undefined) {
        state.isApproved = action.payload.isApproved;
      }
    },
    setErrorMessage: (state, action) => {
      state.errorMessage = action.payload;
      state.isLoading = false;
    },
    setSuccessMessage: (state, action) => {
      state.successMessage = action.payload;
      state.isLoading = false;
    },
    setInfoMessage: (state, action) => {
      state.infoMessage = action.payload;
    },
    clearMessages: (state) => {
      state.errorMessage = null;
      state.successMessage = null;
      state.infoMessage = null;
    },
  },
});

export const {
  loginSuccess,
  logout,
  profileCompleted,
  loginRequest,
  loginFailure,
  updateUserProfile,
  setUserStatus,
  setErrorMessage,
  setSuccessMessage,
  setInfoMessage,
  clearMessages,
} = authSlice.actions;

export default authSlice.reducer;

export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectUserId = (state) => state.auth.userId;
export const selectname = (state) => state.auth.name;
export const selectIsProfileCompleted = (state) => state.auth.isProfileCompleted;
export const selectUserEmail = (state) => state.auth.userEmail;
export const selectUserRole = (state) => state.auth.role;
export const selectUserImageUrl = (state) => state.auth.imageUrl;
export const selectUserEnabled = (state) => state.auth.enabled;
export const selectUserIsApproved = (state) => state.auth.isApproved;

export const selectAuthLoading = (state) => state.auth.isLoading;
export const selectAuthErrorMessage = (state) => state.auth.errorMessage;
export const selectAuthSuccessMessage = (state) => state.auth.successMessage;
export const selectAuthInfoMessage = (state) => state.auth.infoMessage;
export const selectIsApproved = (state) => state.auth.isApproved;
