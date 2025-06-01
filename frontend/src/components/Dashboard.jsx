import React from 'react';
import { useSelector } from 'react-redux';
import { selectUserName, selectUserType } from '../appstore/slices/authSlice'; 

const Dashboard = () => {
  const userName = useSelector(selectUserName);
  const userType = useSelector(selectUserType);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4">
      <h1 className="text-4xl font-bold mb-4">Welcome, {userName || 'User'}!</h1>
      {userType && <p className="text-xl">Your role: <span className="font-semibold">{userType}</span></p>}
      <p className="mt-8 text-lg">This is your main dashboard content.</p>
      <p className="text-md mt-2">You can add more user-specific information and functionalities here.</p>
    </div>
  );
};

export default Dashboard;