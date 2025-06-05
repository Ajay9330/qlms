import React, { useEffect } from "react";
import { Routes, Route } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import Layout from "./pages/Layout";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import FeedbackList from "./components/FeedbackList";
import { ManageUsers } from "./pages/admin/ManageUsers";
import { UserProfile } from "./pages/UserProfile";
import Welcome from "./components/Welcome";
import authService from "./services/authService";
import CoursesGrid from "./components/Courses/CoursesGrid";
import {
  selectUserRole,
  selectAuthLoading,
  selectIsAuthenticated,
  loginRequest,
  loginSuccess,
  loginFailure,
} from "./appstore/slices/authSlice";

const NotFound = () => <p>404 - Not Found</p>;

function App() {
  const dispatch = useDispatch();
  const userRole = useSelector(selectUserRole);
  const loading = useSelector(selectAuthLoading);
  const isAuthenticated = useSelector(selectIsAuthenticated);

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
      <div className="flex justify-center items-center h-screen bg-base-300 text-white">
        <span className="loading loading-spinner loading-lg"></span>
        <p className="ml-4 text-xl">Loading user data...</p>
      </div>
    );
  }

  return (
    <div className="bg-base-300 min-h-screen">
      <Routes>
        <Route path="/" element={<Layout />}>
          {userRole === "admin" && (
            <>
              <Route index element={<Dashboard />} />
              <Route path="manage" element={<p>Admin Manage Page</p>} />
              <Route path="add" element={<ManageUsers />} />
              <Route path="courses" element={<CoursesGrid/>} />
            </>
          )}
          {userRole === "teacher" && (
            <>
              <Route index element={<Dashboard />} />
              <Route path="courses" element={<CoursesGrid/>} />
              <Route path="feedbacks" element={<FeedbackList />} />
            </>
          )}
          {userRole === "student" && (
            <>
              <Route index element={<Dashboard />} />
              <Route path="courses" element={<CoursesGrid/>} />
              <Route path="study" element={<p>Student study Page</p>} />
            </>
          )}
          {userRole && <Route path="/profile" element={<UserProfile />} />}
          {!userRole && (
            <>
              <Route index element={<Welcome />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </>
          )}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
