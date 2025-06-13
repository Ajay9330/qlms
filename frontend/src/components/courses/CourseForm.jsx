import React, { useState, useEffect } from "react";
import adminService from "../../services/adminService";
import courseService from "../../services/courseService";
const CourseForm = ({ course = null, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    teacherId: "",
    imageUrl: "",
  });

  const [teachers, setTeachers] = useState([]);
  const [isLoadingTeachers, setIsLoadingTeachers] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (course) {
      setFormData({
        title: course.title || "",
        description: course.description || "",
        teacherId: course.teacher?.id?.toString() || "",
        imageUrl: course.imageUrl || "",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        teacherId: "",
        imageUrl: "",
      });
    }
  }, [course]);

  useEffect(() => {
    const loadTeachers = async () => {
      setIsLoadingTeachers(true);
      try {
        const teacherList = await adminService.getTeachers();
        setTeachers(teacherList);
      } catch {
        setError("Failed to fetch teachers");
      } finally {
        setIsLoadingTeachers(false);
      }
    };
    loadTeachers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccess("");
    try {
      const payload = {
        ...formData,
        teacherId: Number(formData.teacherId),
      };

      if (course) {
        await courseService.updateCourse(course.id, payload);
        setSuccess("Course updated successfully!");
      } else {
        await courseService.createCourse(payload);
        setSuccess("Course created successfully!");
        setFormData({ title: "", description: "", teacherId: "", imageUrl: "" });
      }

      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to submit course");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">
        {course ? "Edit Course" : "Create New Course"}
      </h2>

      <div>
        <label htmlFor="title" className="block mb-1 font-semibold">
          Course Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
          placeholder="Intro to Machine Learning"
        />
      </div>

      <div>
        <label htmlFor="description" className="block mb-1 font-semibold">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          className="textarea textarea-bordered w-full h-24"
          placeholder="Learn basic ML models and neural networks."
        />
      </div>

      <div>
        <label htmlFor="teacherId" className="block mb-1 font-semibold">
          Teacher
        </label>
        <select
          id="teacherId"
          name="teacherId"
          value={formData.teacherId}
          onChange={handleChange}
          // required
          disabled={isLoadingTeachers}
          className="select select-bordered w-full"
        >
          <option value="" disabled>
            {isLoadingTeachers ? "Loading teachers..." : "Select a teacher"}
          </option>
          {teachers.map((teacher) => (
            <option key={teacher.id} value={teacher.id}>
              {teacher.email}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="imageUrl" className="block mb-1 font-semibold">
          Cover Image URL
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          type="url"
          value={formData.imageUrl}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
          placeholder="https://example.com/image.jpg"
        />
      </div>

      {error && <p className="text-red-600">{error}</p>}
      {success && <p className="text-green-600">{success}</p>}

      <div className="flex gap-4 mt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary flex-1"
        >
          {isSubmitting
            ? course
              ? "Updating..."
              : "Creating..."
            : course
            ? "Update Course"
            : "Create Course"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-secondary flex-1"
            disabled={isSubmitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default CourseForm;
