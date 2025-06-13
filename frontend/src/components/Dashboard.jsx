import React from 'react';
import { useSelector } from 'react-redux';
import {
  selectUserEmail,
  selectIsProfileCompleted,
  selectUserRole,
  selectName,
  selectUserImageUrl,
} from '../appstore/slices/authSlice';
import { Link } from 'react-router';
import {
  Users,
  Settings,
  BarChart2,
  Book,
  MessageCircle,
  UserCircle,
  BookOpen,
  Lightbulb,
} from 'lucide-react';

// Map icon names to Lucide icons for easy access
const lucideIcons = {
  group: <Users className="w-8 h-8" />,
  settings: <Settings className="w-8 h-8" />,
  analytics: <BarChart2 className="w-8 h-8" />,
  book: <Book className="w-8 h-8" />,
  feedback: <MessageCircle className="w-8 h-8" />,
  account_circle: <UserCircle className="w-8 h-8" />,
  menu_book: <BookOpen className="w-8 h-8" />,
  lightbulb: <Lightbulb className="w-8 h-8" />,
};

const DashboardLinkCard = ({ title, description, to, iconName }) => (
  <Link to={to} className="w-full">
    <div className="card bg-base-200 shadow-xl hover:shadow-lg hover:shadow-primary transition-all duration-300 hover:-translate-y-1 cursor-pointer">
      <div className="card-body items-center text-center">
        <div className="mb-2 text-secondary">{lucideIcons[iconName]}</div>
        <h3 className="card-title text-lg md:text-xl">{title}</h3>
        <p className="text-sm opacity-80">{description}</p>
      </div>
    </div>
  </Link>
);

const Dashboard = () => {
  const userEmail = useSelector(selectUserEmail);
  const isProfileCompleted = useSelector(selectIsProfileCompleted);
  const userRole = useSelector(selectUserRole) || '';
  const userName = useSelector(selectName);
  const userImageUrl = useSelector(selectUserImageUrl);

  // Capitalize role for display
  const displayRole = userRole.charAt(0).toUpperCase() + userRole.slice(1);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4 sm:p-6 md:p-10 bg-base-300 text-base-content">
      
      <div className="flex flex-col items-center mb-6 animate-fade-in max-w-full px-2 sm:px-4 md:px-0">
        <div className="avatar mb-4">
          <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            {userImageUrl ? (
              <img src={userImageUrl} alt={`${userName || 'User'} avatar`} className="object-cover" />
            ) : (
              <div className="flex items-center justify-center w-full h-full bg-neutral text-neutral-content text-5xl font-bold">
                {userName ? userName.charAt(0).toUpperCase() : 'U'}
              </div>
            )}
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2 text-center">
          Welcome, <span className="text-primary">{userName || 'User'}</span>!
        </h1>
        <div className="badge badge-accent badge-lg mb-2">{displayRole || 'N/A'}</div>
        <p className="text-base sm:text-lg md:text-xl font-medium text-base-content text-opacity-80 text-center">
          <span className="font-semibold">Email:</span> <span className="text-accent break-all">{userEmail || 'N/A'}</span>
        </p>
      </div>

      {!isProfileCompleted ? (
        <div className="alert alert-warning shadow-lg mt-8 max-w-lg animate-slide-up mx-4 sm:mx-auto flex flex-col items-center">
          <span className="text-xl font-bold mb-2">Action Required!</span>
          <span className="mb-4 text-sm">
            Your profile is not fully set up. Complete it to unlock all features and personalize your experience.
          </span>
          <Link to="/profile" className="btn btn-warning btn-wide btn-lg">
            Complete Your Profile Now
          </Link>
        </div>
      ) : (
        <div className="w-full max-w-6xl md:mt-6 px-2 sm:px-4 md:px-0">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-center">Your Quick Access</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {userRole.toLowerCase() === 'admin' && (
              <>
                <DashboardLinkCard
                  title="Manage Users"
                  description="Access user accounts and permissions."
                  to="/manage-users"
                  iconName="group"
                />
                <DashboardLinkCard
                  title="Courses"
                  description="Manage all courses and content."
                  to="/courses"
                  iconName="book"
                />
                <DashboardLinkCard
                  title="profile"
                  description="Manage your details and preferences."
                  to="/profile"
                  iconName="account_circle"
                />
              </>
            )}
            {userRole.toLowerCase() === 'teacher' && (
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
            {userRole.toLowerCase() === 'student' && (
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
    </div>
  );
};

export default Dashboard;
