import React, { useEffect } from 'react';
import { Routes, Route, Outlet } from 'react-router';
import Layout from './pages/Layout';
import Login from './components/Login';
import { selectAuthLoading, selectUserRole } from './appstore/slices/authSlice';
import { useSelector } from 'react-redux';
import { UserProfile } from './pages/UserProfile';
import Dashboard from './components/Dashboard';
import  { ApproveUsers } from './pages/admin/ApproveUsers';
import { ManageUsers } from './pages/admin/ManageUsers';

const NotFound = () => <p>404 - Not Found</p>;

function App() {
  const userRole = useSelector(selectUserRole);
  const loading = useSelector(selectAuthLoading);
  useEffect(()=>{
    
  })
  // if(loading){
  //   return <p>
  //     loading
  //   </p>
  // }

  return (
    <div className="bg-primary h-screen">
      <Routes>
        <Route path="/" element={<Layout />}>
          {userRole === "admin" && (
            <>
              <Route index element={<Dashboard />} />
              <Route path="manage" element={<p>Admin Manage Page</p>} />
              <Route path="add" element={<ManageUsers/>} />
            </>
          )}
          {userRole === "teacher" && (
            <>
              <Route index element={<Dashboard />} />
              <Route path="courses" element={<p>Teacher Courses Page</p>} />
              <Route path="feedbacks" element={<p>feedbacks</p>} />
            </>
          )}
          {userRole === "student" && (
            <>
              <Route index element={<Dashboard />} />
              <Route path="courses" element={<p>Student Courses</p>} />
              <Route path="study" element={<p>Student study Page</p>} />
            </>
          )}
          {userRole && <Route path="/profile" element={<UserProfile />} />}
          {!userRole && <Route index element={<Login />} />}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
