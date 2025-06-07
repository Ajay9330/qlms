import React, { useState, useRef, useEffect } from 'react';
import adminService from '../../services/adminService';
adminService
const CreateCourse = () => {
  const [courseData, setCourseData] = useState({
    title: '',
    description: '',
    teacherId: '', 
    imageUrl: '',
  });

  const [teachers, setTeachers] = useState([]);
  const [isLoadingTeachers, setIsLoadingTeachers] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const modalRef = useRef(null);

  useEffect(() => {
    const loadTeachers = async () => {
      setIsLoadingTeachers(true);
      try {
        const teacherList = await adminService.getTeachers();
        setTeachers(teacherList);
      } catch (error) {
        setError("Failed to fetch teachers");
      } finally {
        setIsLoadingTeachers(false);
      }
    };
    loadTeachers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourseData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');
    try {
      // Prepare payload
      const payload = {
        ...courseData,
        teacherId: Number(courseData.teacherId),
      };
      await adminService.createCourse(payload);
      setSuccess('Course created successfully!');
      setCourseData({ title: '', description: '', teacherId: '', imageUrl: '' });
      modalRef.current.close();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create course');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <button className="btn btn-primary" onClick={() => modalRef.current.showModal()}>
        Create New Course
      </button>

      <dialog id="my_modal_3" className="modal" ref={modalRef}>
        <div className="modal-box">
          <form onSubmit={handleSubmit}>
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              onClick={() => modalRef.current.close()}
            >
              ✕
            </button>

            <h3 className="font-bold text-lg mb-4">Add a New Course</h3>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Course Title</legend>
              <input
                type="text"
                name="title"
                value={courseData.title}
                onChange={handleChange}
                placeholder="e.g., Intro to Machine Learning"
                className="input w-full"
                required
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Description</legend>
              <textarea
                name="description"
                value={courseData.description}
                onChange={handleChange}
                className="textarea h-24 w-full"
                placeholder="Learn basic ML models and neural networks."
                required
              ></textarea>
            </fieldset>
            
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Teacher</legend>
              <select
                name="teacherId"
                value={courseData.teacherId}
                onChange={handleChange}
                className="select w-full"
                required
                disabled={isLoadingTeachers}
              >
                <option value="" disabled>
                  {isLoadingTeachers ? 'Loading teachers...' : 'Select a teacher'}
                </option>
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.name}
                  </option>
                ))}
              </select>
            </fieldset>
            
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Cover Image URL</legend>
              <input
                type="url"
                name="imageUrl"
                value={courseData.imageUrl}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="input w-full"
                required
              />
            </fieldset>

            <div className="modal-action">
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Creating...' : 'Create Course'}
              </button>
            </div>
            {error && <div className="text-error mt-2">{error}</div>}
            {success && <div className="text-success mt-2">{success}</div>}
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default CreateCourse;
