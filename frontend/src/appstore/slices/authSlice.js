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
  registrationDateTime: null,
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
      const payload = action.payload;
      state.isAuthenticated = true;
      state.userId = payload.id;
      state.userEmail = payload.email;
      state.name = payload.name;
      state.imageUrl = payload.imageURL || null; // Note: imageURL from API
      state.isProfileCompleted = payload.profileCompleted;
      state.enabled = payload.enabled;
      state.isApproved = payload.approved;       // Note: approved from API
      state.registrationDateTime = payload.registrationDateTime || null;
      state.isLoading = false;
      state.errorMessage = null;
      state.successMessage = payload.message || "Login successful!";
      state.infoMessage = null;
      state.role = payload.role.toLowerCase();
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
      state.registrationDateTime = null;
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
      state.registrationDateTime = null;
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
        // Optional: update registrationDateTime if provided (usually not updated)
        if (action.payload.registrationDateTime !== undefined) {
          state.registrationDateTime = action.payload.registrationDateTime;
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

// Selectors
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectUserId = (state) => state.auth.userId;
export const selectName = (state) => state.auth.name;
export const selectIsProfileCompleted = (state) => state.auth.isProfileCompleted;
export const selectUserEmail = (state) => state.auth.userEmail;
export const selectUserRole = (state) => state.auth.role;
export const selectUserImageUrl = (state) => state.auth.imageUrl;
export const selectUserEnabled = (state) => state.auth.enabled;
export const selectUserIsApproved = (state) => state.auth.isApproved;
export const selectUserRegistrationDateTime = (state) => state.auth.registrationDateTime;

export const selectAuthLoading = (state) => state.auth.isLoading;
export const selectAuthErrorMessage = (state) => state.auth.errorMessage;
export const selectAuthSuccessMessage = (state) => state.auth.successMessage;
export const selectAuthInfoMessage = (state) => state.auth.infoMessage;
