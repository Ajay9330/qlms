// src/pages/courses/CoursesLayout.jsx
import React from "react";
import { Outlet, NavLink, useParams } from "react-router";

const CoursesLayout = () => {
  const { courseId } = useParams();

  return (
    <div className="flex w-full ">

      <main className="flex-1 w-full">
        <Outlet />
      </main>
    </div>
  );
};

export default CoursesLayout;
