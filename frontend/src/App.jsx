import React, { useEffect,useState } from "react";
import { Routes, Route, Navigate } from "react-router"; 
import { useDispatch, useSelector } from "react-redux";
import Layout from "./pages/Layout";
import Login from "./components/common/Login";
import Dashboard from "./components/Dashboard";
import FeedbackList from "./components/FeedbackList";
import { ManageUsers } from "./pages/admin/ManageUsers";
import { UserProfile } from "./pages/UserProfile";
import Welcome from "./components/common/Welcome";
import authService from "./services/authService";
import NotFound from "./components/utility/NotFound";
import CoursesGrid from './components/courses/CoursesGrid'
import {
  selectUserRole,
  selectAuthLoading,
  loginRequest,
  loginSuccess,
 loginFailure,
} from "./appstore/slices/authSlice";
import { Loader } from "./components/utility/Loader";
import ParticlesBackground from "./components/common/ParticleBackground";
import CourseTopics from "./components/courses/CourseTopics";
import TopicDetail from "./components/courses/TopicDetails";
import CoursesLayout from "./components/courses/CoursesLayout";
import PasswordReset from "./components/common/PasswordReset";
import NotesCodeDashboard from "./components/NotesCodeDashboard";
import ForgotPassword from "./components/common/ForgotPassword";
import TeacherProgressDashboard from "./progress/TeacherPogressDashobard";


function App() {
  const dispatch = useDispatch();
  const userRole = useSelector(selectUserRole);
  const loading = useSelector(selectAuthLoading);

  const [delayDone, setDelayDone] = useState(false);
  const timeout = 1000;

  useEffect(() => {
    const fetchUser = async () => {
      dispatch(loginRequest());
      try {
        const userData = await authService.getCurrentUser();
        dispatch(loginSuccess(userData));
      } catch (error) {
        dispatch(loginFailure(JSON.stringify(error)));
      }
    };
    fetchUser();
  }, [dispatch]);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        setDelayDone(true);
      }, timeout);
      return () => clearTimeout(timer);
    }
  }, [loading, timeout]);

  if (loading || !delayDone) {
    return (
      <Loader/>
    );
  }
  const isTeacherOrAdmin = userRole === "teacher" || userRole === "admin";
  return (
    <div className=" min-h-screen">
      <div className="absolute top-0 left-0 -z-10 ">
      <ParticlesBackground/>
      </div>
      <Routes>
        <Route path="/" element={<Layout userRole={userRole} />}>

          <Route index element={userRole ? <Dashboard /> : <Welcome />} />
          <Route path="login" element={!userRole ? <Login /> : <Navigate to="/" replace />} />
          <Route path="forgot-password" element={!userRole ?<ForgotPassword/> : <Navigate to="/" replace />} />
          <Route path="reset-password" element={<PasswordReset />} />
          <Route 
            path="progress-dashboard" 
            element={isTeacherOrAdmin ? <TeacherProgressDashboard /> : <Navigate to="/" replace />} 
          />

          <Route path="manage-users" element={userRole === "admin" ? <ManageUsers />  : <Navigate to="/" replace />} />
          <Route
              path="courses"
              element={userRole === "admin"|| userRole=="student" || userRole=="teacher" ? <CoursesLayout /> : <Navigate to="/" replace />}
            >
              <Route index element={<CoursesGrid />} />
              <Route path=":courseId" element={<CourseTopics />} />
              <Route path=":courseId/:topicId" element={<TopicDetail />} />
            </Route>
            <Route path="courses" element={userRole === "teacher" || userRole === "student" ? <CoursesGrid role={userRole} /> : <Navigate to="/" replace />} />
            <Route path="feedbacks" element={userRole === "teacher" ? <FeedbackList /> : <Navigate to="/" replace />} />
          <Route path="study" element={userRole === "student" ? <NotesCodeDashboard/> : <Navigate to="/" replace />} />
          <Route path="profile" element={userRole ? <UserProfile /> : <Navigate to="/" replace />} />
        </Route>
       
        <Route path="*" element={<NotFound />} />
        </Routes>
    </div>
  );
}

export default App;
