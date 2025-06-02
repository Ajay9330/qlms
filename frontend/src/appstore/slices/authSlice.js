import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: true,
<<<<<<< HEAD
  user: "ajaykumar",
  userName: "akryadav@google.com",
  isProfileCompleted: false,
  isLoading: false,
  error: null,
=======
  userEmail: "akryadav@google.com",
  name: "Ajaykumar",
  imageUrl: null,
  isProfileCompleted: false,
  isLoading: false,
  errorMessage: null,
  successMessage: null,
  infoMessage: null,
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
  role: 'student',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
<<<<<<< HEAD
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.userName = action.payload.userName;
      state.isProfileCompleted = action.payload.isProfileCompleted;
      state.isLoading = false;
      state.error = null;
      state.role = action.payload.role;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.userName = null;
      state.isProfileCompleted = false;
      state.isLoading = false;
      state.error = null;
=======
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
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
      state.role = null;
    },
    profileCompleted: (state) => {
      state.isProfileCompleted = true;
    },
<<<<<<< HEAD
    loginRequest: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.user = null;
      state.userName = null;
      state.isProfileCompleted = false;
      state.role = null;
    },
    updateUserProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        if (action.payload.userName) {
          state.userName = action.payload.userName;
=======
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
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
        }
        if (typeof action.payload.isProfileCompleted === 'boolean') {
          state.isProfileCompleted = action.payload.isProfileCompleted;
        }
<<<<<<< HEAD
        if (action.payload.role) {
=======
        if (action.payload.role !== undefined) {
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
          state.role = action.payload.role;
        }
      }
    },
<<<<<<< HEAD
=======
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
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
  },
});

export const {
  loginSuccess,
  logout,
  profileCompleted,
  loginRequest,
  loginFailure,
  updateUserProfile,
<<<<<<< HEAD
=======
  setErrorMessage,
  setSuccessMessage,
  setInfoMessage,
  clearMessages,
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
} = authSlice.actions;

export default authSlice.reducer;

export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
<<<<<<< HEAD
export const selectUserName = (state) => state.auth.userName;
export const selectIsProfileCompleted = (state) => state.auth.isProfileCompleted;
export const selectUser = (state) => state.auth.user;
export const selectAuthLoading = (state) => state.auth.isLoading;
export const selectAuthError = (state) => state.auth.error;
export const selectUserRole = (state) => state.auth.role;
=======
export const selectname = (state) => state.auth.name;
export const selectIsProfileCompleted = (state) => state.auth.isProfileCompleted;
export const selectUserEmail = (state) => state.auth.userEmail;
export const selectAuthLoading = (state) => state.auth.isLoading;
export const selectAuthErrorMessage = (state) => state.auth.errorMessage;
export const selectAuthSuccessMessage = (state) => state.auth.successMessage;
export const selectAuthInfoMessage = (state) => state.auth.infoMessage;
export const selectUserRole = (state) => state.auth.role;
export const selectUserImageUrl = (state) => state.auth.imageUrl;
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
