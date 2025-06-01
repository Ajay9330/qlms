import React from 'react';
import { Routes, Route, Outlet } from 'react-router';
import Layout from './pages/Layout';
import Login from './components/Login';
import { selectAuthLoading, selectUserRole } from './appstore/slices/authSlice';
import { useSelector } from 'react-redux';

const NotFound = () => <p>404 - Not Found</p>;



function App() {
  const userRole = useSelector(selectUserRole);
  const loading = useSelector(selectAuthLoading);
  if(loading){
    return <p>
      loading
    </p>
  }

  return (
    <div className='bg-primary h-screen'>
      <Routes>
        <Route path="/" element={<Layout />}>
          {userRole === 'admin' && (
            <>
              <Route index element={<p>Admin Dashboard</p>} />
              <Route path="manage" element={<p>Admin Manage Page</p>} />
              <Route path="reports" element={<p>Admin Reports Page</p>} />
              <Route path="settings" element={<p>Admin Settings Page</p>} />
            </>
          )}
          {userRole === 'teacher' && (
            <>
              <Route index element={<p>Teacher Dashboard</p>} />
              <Route path="courses" element={<p>Teacher Courses Page</p>} />
              <Route path="students" element={<p>Teacher Students Page</p>} />
              <Route path="gradebook" element={<p>Teacher Gradebook Page</p>} />
            </>
          )}
          {userRole === 'student' && (
            <>
              <Route index element={<p>Student Dashboard</p>} />
              <Route path="courses" element={<p>Student Courses</p>} />
              <Route path="study" element={<p>Student study Page</p>} />
              <Route path="profile" element={<p>Student Profile Page</p>} />
            </>
          )}
          {!userRole && <Route index element={<Login />} />}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
