import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router"; // Use react-router-dom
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
import NotFound from "./components/NotFound";
import CoursesGrid from './components/courses/CoursesGrid';
import {
  selectUserRole,
  selectAuthLoading,
  selectIsAuthenticated,
  loginRequest,
  loginSuccess,
 loginFailure,
} from "./appstore/slices/authSlice";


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

  return (
    <div className="bg-base-300 min-h-screen">
      <Routes>
        <Route path="/" element={<Layout userRole={userRole} />}>
          {/* Always define all routes */}
          <Route index element={userRole ? <Dashboard /> : <Welcome />} />
          <Route path="login" element={!userRole ? <Login /> : <Navigate to="/" replace />} />
          <Route path="signup" element={!userRole ? <Signup /> : <Navigate to="/" replace />} />

          <Route path="manage-users" element={userRole === "admin" ? <ManageUsers />  : <Navigate to="/" replace />} />
          <Route path="manage-courses" element={userRole === "admin" ?<CoursesGrid/>: <Navigate to="/" replace />} />
          <Route path="courses" element={userRole === "teacher" || userRole === "student" ? <p>{userRole === "teacher" ? "Teacher Courses Page" : "Student Courses"}</p> : <Navigate to="/" replace />} />
          <Route path="feedbacks" element={userRole === "teacher" ? <FeedbackList /> : <Navigate to="/" replace />} />
          <Route path="study" element={userRole === "student" ? <p>Student study Page</p> : <Navigate to="/" replace />} />
          <Route path="profile" element={userRole ? <UserProfile /> : <Navigate to="/" replace />} />
        </Route>
        {/* Redirect all other paths to root */}
        <Route path="*" element={<NotFound />} />
        </Routes>
    </div>
  );
}

export default App;
