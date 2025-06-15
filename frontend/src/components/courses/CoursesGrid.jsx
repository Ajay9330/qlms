import React, { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import CourseForm from "./CourseForm"; // Reusable form for create/edit
import courseService from "../../services/courseService";
import { useSelector } from "react-redux";
import { selectUserRole } from "../../appstore/slices/authSlice";

const CoursesGrid = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const role = useSelector(selectUserRole);

  const [editingCourse, setEditingCourse] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch courses from API
  const fetchCourses = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await courseService.getAllCourses();
      setCourses(data);
    } catch (err) {
      setError(err.message || "Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Open form for creating a new course
  const openCreateForm = () => {
    setEditingCourse(null);
    setShowForm(true);
  };

  // Open form for editing an existing course
  const openEditForm = (course) => {
    setEditingCourse(course);
    setShowForm(true);
  };

  // Close form modal
  const closeForm = () => {
    setShowForm(false);
    setEditingCourse(null);
  };

  // After create or update, refresh list and close form
  const handleFormSuccess = () => {
    fetchCourses();
    closeForm();
  };

  if (loading) {
    return (
      <section className="bg-base-200 min-h-screen p-4 flex justify-center items-center">
        <p className="text-lg text-base-content">Loading courses...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-base-200 min-h-screen p-4 flex justify-center items-center">
        <p className="text-lg text-red-600">{error}</p>
      </section>
    );
  }

  return (
    <>
      <section className=" min-h-screen p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8 border-b border-base-300 pb-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-base-content">
              Our Courses
            </h1>
            {
              role=="admin" &&
            <button  onClick={openCreateForm} className="btn btn-neutral">
            Create New Course
          </button>
            }

          </div>

          <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 place-items-center">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onEdit={openEditForm} // Pass edit handler
              />
            ))}
          </section>
        </div>
      </section>

      {/* Modal for Create/Edit form */}
      {showForm && (
        <dialog open className="modal modal-open">
          <div className="modal-box max-w-lg">
            <CourseForm
              course={editingCourse}
              onSuccess={handleFormSuccess}
              onCancel={closeForm}
            />
          </div>
        </dialog>
      )}
    </>
  );
};

export default CoursesGrid;
