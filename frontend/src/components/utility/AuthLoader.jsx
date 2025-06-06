// src/components/AuthLoader.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectAuthLoading,
  loginRequest,
  loginSuccess,
  loginFailure,
} from "../../appstore/slices/authSlice";
import authService from "../../services/authService";

export default function AuthLoader({ children }) {
  const dispatch = useDispatch();
  const loading = useSelector(selectAuthLoading);

  useEffect(() => {
    const fetchUser = async () => {
      dispatch(loginRequest());
      try {
        const userData = await authService.getCurrentUser();
        dispatch(loginSuccess(userData));
      } catch (error) {
        dispatch(loginFailure(error.message));
      }
    };
    fetchUser();

  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return children;
}
