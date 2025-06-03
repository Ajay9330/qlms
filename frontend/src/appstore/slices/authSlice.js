import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: true,
  userEmail: "akryadav@google.com",
  name: "Ajaykumar",
  imageUrl: null,
  isProfileCompleted: false,
  isLoading: false,
  errorMessage: null,
  successMessage: null,
  infoMessage: null,
  role: 'teacher',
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
      state.userEmail = action.payload.userEmail;
      state.name = action.payload.name;
      state.imageUrl = action.payload.imageUrl || "";
      state.isProfileCompleted = action.payload.isProfileCompleted;
      state.isLoading = false;
      state.errorMessage = null;
      state.successMessage = action.payload.message || "Login successful!";
      state.infoMessage = null;
      state.role = action.payload.role;
    },
    loginFailure: (state, action) => {
      state.isLoading = false;
      state.errorMessage = action.payload;
      state.isAuthenticated = false;
      state.userEmail = null;
      state.name = null;
      state.imageUrl = "";
      state.isProfileCompleted = false;
      state.successMessage = null;
      state.infoMessage = null;
      state.role = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.userEmail = null;
      state.name = null;
      state.imageUrl = "";
      state.isProfileCompleted = false;
      state.isLoading = false;
      state.errorMessage = null;
      state.successMessage = null;
      state.infoMessage = null;
      state.role = null;
    },
    profileCompleted: (state) => {
      state.isProfileCompleted = true;
    },
    updateUserProfile: (state, action) => {
      if (state.userEmail) {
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
          state.role = action.payload.role;
        }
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
  setErrorMessage,
  setSuccessMessage,
  setInfoMessage,
  clearMessages,
} = authSlice.actions;

export default authSlice.reducer;

export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectname = (state) => state.auth.name;
export const selectIsProfileCompleted = (state) => state.auth.isProfileCompleted;
export const selectUserEmail = (state) => state.auth.userEmail;
export const selectAuthLoading = (state) => state.auth.isLoading;
export const selectAuthErrorMessage = (state) => state.auth.errorMessage;
export const selectAuthSuccessMessage = (state) => state.auth.successMessage;
export const selectAuthInfoMessage = (state) => state.auth.infoMessage;
export const selectUserRole = (state) => state.auth.role;
export const selectUserImageUrl = (state) => state.auth.imageUrl;
