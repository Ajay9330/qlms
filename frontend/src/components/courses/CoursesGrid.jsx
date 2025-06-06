import React from "react";
import CourseCard from "./CourseCard";
import courses from "../../data/courses.json"; 
import CreateCourse from "./CreateCourse";

const CoursesGrid = () => (
  <section>
    <CreateCourse/>
    <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 place-items-center">
      {courses.map((c) => (
        <CourseCard key={c.id} course={c} />
      ))}
    </section>
  </section>

);

export default CoursesGrid;
