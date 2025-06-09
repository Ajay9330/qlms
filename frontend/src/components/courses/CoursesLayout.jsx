// src/pages/courses/CoursesLayout.jsx
import React from "react";
import { Outlet, NavLink, useParams } from "react-router";

const CoursesLayout = () => {
  const { courseId } = useParams();

  return (
    <div className="flex min-h-screen">

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default CoursesLayout;
