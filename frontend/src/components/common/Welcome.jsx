import React from 'react';
import { Link } from 'react-router'; 

const features = [
  {
    icon: 'person',
    colorClass: 'text-blue-500',
    title: 'Users',
    description: (
      <>
        Manage users with roles (admin, teacher, student), profile completion, approval, and authentication.
      </>
    ),
  },
  {
    icon: 'menu_book',
    colorClass: 'text-green-500',
    title: 'Courses',
    description: 'Create and manage courses with assigned teachers.',
  },
  {
    icon: 'list',
    colorClass: 'text-blue-500',
    title: 'Topics',
    description: 'Organize course content into topics with markdown-based material.',
  },
  {
    icon: 'code',
    colorClass: 'text-green-700',
    title: 'Codes & Notes',
    description: 'Add code snippets and notes linked to topics for enhanced learning.',
  },
  {
    icon: 'feedback',
    colorClass: 'text-green-500',
    title: 'Feedbacks & Comments',
    description: 'Provide feedback, ratings, and comments to improve content quality.',
  },
  {
    icon: 'check_circle',
    colorClass: 'text-yellow-400',
    title: 'Checklists',
    description: 'Track learning progress with personalized checklists per topic.',
  },
];

const Welcome = () => {
  return (
    <div className="min-h-screen  flex flex-col items-center justify-center  text-base-content font-serif px-4 sm:px-6 lg:px-8 "> 
      <div className=" text-center space-y-8 sm:space-y-10"> 
        <section className='h-[77vh] flex flex-col justify-center gap-10 backdrop-blur-xs bg-base-100/5'>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-primary leading-tight"> 
          Welcome to <span className="text-secondary">QLMS</span>
        </h1>
        <p className="text-base font-sans sm:text-lg md:text-xl lg:text-2xl opacity-90 mx-auto max-w-xl"> 
          Your all-in-one Learning Management System designed to empower students, teachers, and admins.
          Explore courses, track progress, share notes, and collaborate effectively.
        </p>

        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6"> 
          <Link
            to="/login"
            className="btn btn-outline md:btn-lg btn-accent"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className=" btn-outline btn btn-secondary md:btn-lg"
          >
            Signup
          </Link>
        </div>
        </section>
       

        <section className="mt-12 sm:mt-16 bg-base-200/30 backdrop-blur-xs rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 lg:p-12"> 
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 text-center ">Key Features</h2> 
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"> 
            {features.map(({ icon, colorClass, title, description }) => (
              <div
                key={title}
                className="bg-base-100 p-4 sm:p-6 rounded-lg  flex flex-col items-center text-center space-y-3 sm:space-y-4
                           transform transition-all duration-300 shadow-amber-100 shadow-xs  hover:shadow-md hover:shadow-accent cursor-pointer"
              >
                <span className={`material-symbols-outlined ${colorClass} text-4xl sm:text-5xl`}> 
                  {icon}
                </span>
                <h3 className="font-bold text-xl sm:text-2xl">{title}</h3> 
                <p className="text-sm sm:text-base opacity-80">{description}</p> 
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Welcome;