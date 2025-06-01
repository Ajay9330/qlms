import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: true,
  user: "ajaykumar",
  userName: "akryadav@google.com",
  isProfileCompleted: false,
  isLoading: false,
  error: null,
  role: 'student',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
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
      state.role = null;
    },
    profileCompleted: (state) => {
      state.isProfileCompleted = true;
    },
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
        }
        if (typeof action.payload.isProfileCompleted === 'boolean') {
          state.isProfileCompleted = action.payload.isProfileCompleted;
        }
        if (action.payload.role) {
          state.role = action.payload.role;
        }
      }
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
} = authSlice.actions;

export default authSlice.reducer;

export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectUserName = (state) => state.auth.userName;
export const selectIsProfileCompleted = (state) => state.auth.isProfileCompleted;
export const selectUser = (state) => state.auth.user;
export const selectAuthLoading = (state) => state.auth.isLoading;
export const selectAuthError = (state) => state.auth.error;
export const selectUserRole = (state) => state.auth.role;