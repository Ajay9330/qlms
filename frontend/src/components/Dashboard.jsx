import React from 'react';
import { useSelector } from 'react-redux';
<<<<<<< HEAD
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
=======
import {
  selectUserEmail,
  selectIsProfileCompleted,
  selectUserRole,
  selectname,
  selectUserImageUrl,
} from '../appstore/slices/authSlice';
import { Link } from 'react-router';

const DashboardLinkCard = ({ title, description, to, iconName }) => (
  <Link
    to={to}
    className="
      flex flex-col items-center justify-center text-center
      bg-neutral text-neutral-content p-6 rounded-lg shadow-xl
      hover:bg-neutral-focus hover:shadow-2xl transition-all duration-300
      transform hover:-translate-y-2 cursor-pointer
      min-h-[160px]
      sm:min-h-[180px] md:min-h-[200px]
      px-4 md:px-6
    "
  >
    <div className="mb-3 text-4xl md:text-5xl text-secondary">
      <span className="material-symbols-outlined text-inherit">
        {iconName}
      </span>
    </div>
    <h3 className="text-xl md:text-2xl font-bold mb-2">{title}</h3>
    <p className="text-sm md:text-md text-neutral-content text-opacity-80">{description}</p>
  </Link>
);

const Dashboard = () => {
  const userEmail = useSelector(selectUserEmail);
  const isProfileCompleted = useSelector(selectIsProfileCompleted);
  const userRole = useSelector(selectUserRole);
  const userName = useSelector(selectname);
  const userImageUrl = useSelector(selectUserImageUrl);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4 sm:p-6 md:p-10 bg-base-300 text-base-content">
      <div className="flex flex-col items-center mb-6 animate-fade-in max-w-full px-2 sm:px-4 md:px-0">
        {userImageUrl ? (
          <img
            src={userImageUrl}
            alt={`${userName || 'User'} avatar`}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-4 object-cover border-4 border-primary"
          />
        ) : (
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-4 bg-gray-300 flex items-center justify-center text-4xl sm:text-5xl text-gray-600">
            {userName ? userName.charAt(0).toUpperCase() : 'U'}
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2 text-center">
          Welcome, <span className="text-primary">{userName || 'User'}</span>!
        </h1>
        <p className="text-base sm:text-lg md:text-xl font-medium text-base-content text-opacity-80 text-center">
          Your Email: <span className="text-accent break-all">{userEmail || 'N/A'}</span>
        </p>
        <p className="text-base sm:text-lg md:text-xl font-medium text-base-content text-opacity-80 capitalize text-center">
          Your Role: <span className="text-accent">{userRole || 'N/A'}</span>
        </p>
      </div>

      {!isProfileCompleted ? (
        <div className="bg-warning text-warning-content p-6 rounded-lg shadow-xl mt-8 text-center max-w-lg animate-slide-up mx-4 sm:mx-auto">
          <p className="text-xl sm:text-2xl font-bold mb-3">Action Required!</p>
          <p className="mb-5 text-sm sm:text-base">
            It looks like your profile is not fully set up yet. Completing it will unlock all features and personalize your experience.
          </p>
          <Link
            to="/profile"
            className="btn btn-warning btn-lg text-warning-content transition-transform transform hover:scale-105"
          >
            Complete Your Profile Now
          </Link>
        </div>
      ) : (
        <div className="w-full max-w-6xl md:mt-6 px-2 sm:px-4 md:px-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-center">Your Quick Access</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {userRole === 'admin' && (
              <>
                <DashboardLinkCard
                  title="Manage Users"
                  description="Access user accounts and permissions."
                  to="/manage"
                  iconName="group"
                />
                <DashboardLinkCard
                  title="System Settings"
                  description="Configure application-wide settings."
                  to="/settings"
                  iconName="settings"
                />
                <DashboardLinkCard
                  title="Admin Reports"
                  description="View system analytics and reports."
                  to="/reports"
                  iconName="analytics"
                />
              </>
            )}

            {userRole === 'teacher' && (
              <>
                <DashboardLinkCard
                  title="My Courses"
                  description="Manage your assigned courses and content."
                  to="/courses"
                  iconName="book"
                />
                <DashboardLinkCard
                  title="Feedbacks"
                  description="View and respond to student feedback."
                  to="/feedbacks"
                  iconName="feedback"
                />
                <DashboardLinkCard
                  title="Profile Settings"
                  description="Update your personal and professional info."
                  to="/profile"
                  iconName="account_circle"
                />
              </>
            )}

            {userRole === 'student' && (
              <>
                <DashboardLinkCard
                  title="My Courses"
                  description="Access your enrolled learning materials."
                  to="/courses"
                  iconName="menu_book"
                />
                <DashboardLinkCard
                  title="Study Resources"
                  description="Find extra materials to aid your learning."
                  to="/study"
                  iconName="lightbulb"
                />
                <DashboardLinkCard
                  title="My Profile"
                  description="Update your personal information."
                  to="/profile"
                  iconName="account_circle"
                />
              </>
            )}

          </div>
        </div>
      )}
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
    </div>
  );
};

<<<<<<< HEAD
export default Dashboard;
=======
export default Dashboard;
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
