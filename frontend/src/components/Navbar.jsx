import React from 'react';

const Navbar = () => {
  const user = {
    name: 'John Doe',
    profilePic: 'https://99designs-blog.imgix.net/blog/wp-content/uploads/2022/06/Starbucks_Corporation_Logo_2011.svg-e1657703028844.png?auto=format&q=60&fit=max&w=930' 
  };

  return (
    <nav className="bg-gradient-to-br from-blue-400 to-white-200 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <img src="https://img.freepik.com/free-vector/bird-colorful-logo-gradient-vector_343694-1365.jpg?semt=ais_hybrid&w=740" alt="Logo" className="h-10 mr-4" />
        </div>
        <div className="flex items-center">
          <img
            src={user.profilePic}
            alt="Profile"
            className="h-10 w-10 rounded-full object-cover mr-2"
          />
          <span className="text-black font-medium">{user.name}</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;