import React from "react";
import CourseCard from "./CourseCard";
import courses from "/home/amanusmani/qlms/frontend/src/data/courses.json"; 

const CoursesGrid = () => (
  <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 place-items-center">
    {courses.map((c) => (
      <CourseCard key={c.id} course={c} />
    ))}
  </section>
);

export default CoursesGrid;
