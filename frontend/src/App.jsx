<<<<<<< HEAD
import React from 'react';
=======
import React, { useEffect } from 'react';
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
import { Routes, Route, Outlet } from 'react-router';
import Layout from './pages/Layout';
import Login from './components/Login';
import { selectAuthLoading, selectUserRole } from './appstore/slices/authSlice';
import { useSelector } from 'react-redux';
<<<<<<< HEAD
=======
import { UserProfile } from './pages/UserProfile';
import Dashboard from './components/Dashboard';
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0

const NotFound = () => <p>404 - Not Found</p>;



function App() {
  const userRole = useSelector(selectUserRole);
  const loading = useSelector(selectAuthLoading);
<<<<<<< HEAD
=======
  useEffect(()=>{
    
  })
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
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
<<<<<<< HEAD
              <Route index element={<p>Admin Dashboard</p>} />
              <Route path="manage" element={<p>Admin Manage Page</p>} />
              <Route path="reports" element={<p>Admin Reports Page</p>} />
=======
              <Route index element={<Dashboard/>} />
              <Route path="manage" element={<p>Admin Manage Page</p>} />
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
              <Route path="settings" element={<p>Admin Settings Page</p>} />
            </>
          )}
          {userRole === 'teacher' && (
            <>
<<<<<<< HEAD
              <Route index element={<p>Teacher Dashboard</p>} />
              <Route path="courses" element={<p>Teacher Courses Page</p>} />
              <Route path="students" element={<p>Teacher Students Page</p>} />
              <Route path="gradebook" element={<p>Teacher Gradebook Page</p>} />
=======
              <Route index element={<Dashboard/>} />
              <Route path="courses" element={<p>Teacher Courses Page</p>} />
              <Route path="feedbacks" element={<p>feedbacks</p>} />
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
            </>
          )}
          {userRole === 'student' && (
            <>
<<<<<<< HEAD
              <Route index element={<p>Student Dashboard</p>} />
              <Route path="courses" element={<p>Student Courses</p>} />
              <Route path="study" element={<p>Student study Page</p>} />
              <Route path="profile" element={<p>Student Profile Page</p>} />
            </>
          )}
=======
              <Route index element={<Dashboard/>} />
              <Route path="courses" element={<p>Student Courses</p>} />
              <Route path="study" element={<p>Student study Page</p>} />
            </>
          )}
          {userRole && <Route path='/profile' element={<UserProfile/> }/>}
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
          {!userRole && <Route index element={<Login />} />}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
