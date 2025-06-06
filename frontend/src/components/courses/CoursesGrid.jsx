import React from "react";
import CourseCard from "./CourseCard";
import courses from "../../data/courses.json"; 
import CreateCourse from "./CreateCourse";

const CoursesGrid = () => (
  // Main container with background color and responsive padding
  <section className="bg-base-200 min-h-screen p-4 sm:p-6 lg:p-8">
    <div className="max-w-7xl mx-auto">
      
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8 border-b border-base-300 pb-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-base-content">
          Our Courses
        </h1>
        {/* CreateCourse component is now neatly aligned */}
        <CreateCourse />
      </div>

      {/* Course Grid */}
      <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 place-items-center">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </section>

    </div>
  </section>
);

export default CoursesGrid;