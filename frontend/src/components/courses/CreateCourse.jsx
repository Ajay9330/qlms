import React, { useState, useRef, useEffect } from 'react';

// --- Simulated API call to fetch teachers ---
const fetchTeachersFromAPI = () => {
  console.log('Fetching teachers...');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 't1', name: 'Dr. Angela Yu' },
        { id: 't2', name: 'Dr. Yann LeCun' },
        { id: 't3', name: 'Maximilian Schwarzmüller' },
        { id: 't4', name: 'Brad Traversy' },
      ]);
    }, 1000); // Simulate 1-second network delay
  });
};
// --- End of simulation ---

const CreateCourse = () => {
  const [courseData, setCourseData] = useState({
    title: '',
    description: '',
    teacher: '', // This will now hold the selected teacher's name
    cover: '',
  });

  // New state for the list of teachers and loading status
  const [teachers, setTeachers] = useState([]);
  const [isLoadingTeachers, setIsLoadingTeachers] = useState(false);

  const modalRef = useRef(null);
  
  // Fetch teachers when the component mounts
  useEffect(() => {
    const loadTeachers = async () => {
      setIsLoadingTeachers(true);
      try {
        const teacherList = await fetchTeachersFromAPI();
        setTeachers(teacherList);
      } catch (error) {
        console.error("Failed to fetch teachers", error);
        // Optionally set an error state here
      } finally {
        setIsLoadingTeachers(false);
      }
    };
    loadTeachers();
  }, []); // Empty array ensures this runs only once on mount

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourseData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting new course data:', courseData);
    modalRef.current.close();
    setCourseData({ title: '', description: '', teacher: '', cover: '' });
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

            {/* --- Fieldset for Course Title --- */}
            <fieldset className="fieldset ">
              <legend className="fieldset-legend ">Course Title</legend>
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

            {/* --- Fieldset for Description --- */}
            <fieldset className="fieldset ">
              <legend className="fieldset-legend ">Description</legend>
              <textarea
                name="description"
                value={courseData.description}
                onChange={handleChange}
                className="textarea h-24 w-full"
                placeholder="Learn basic ML models and neural networks."
                required
              ></textarea>
            </fieldset>
            
            {/* --- Fieldset for Teacher Dropdown --- */}
            <fieldset className="fieldset ">
              <legend className="fieldset-legend ">Teacher</legend>
              <select
                name="teacher"
                value={courseData.teacher}
                onChange={handleChange}
                className="select w-full" // Using the 'select' class for consistent styling
                required
                disabled={isLoadingTeachers} // Disable while teachers are loading
              >
                <option value="" disabled>
                  {isLoadingTeachers ? 'Loading teachers...' : 'Select a teacher'}
                </option>
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.name}>
                    {teacher.name}
                  </option>
                ))}
              </select>
            </fieldset>
            
            {/* --- Fieldset for Cover Image URL --- */}
            <fieldset className="fieldset ">
              <legend className="fieldset-legend ">Cover Image URL</legend>
              <input
                type="url"
                name="cover"
                value={courseData.cover}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="input w-full"
                required
              />
            </fieldset>

            <div className="modal-action">
              <button type="submit" className="btn btn-primary">
                Create Course
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default CreateCourse;