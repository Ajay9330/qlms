import React, { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router"; // Use react-router-dom!
import { useSelector } from "react-redux";
import topicService from "../../services/topicService";
import { selectIsSidebarOpen } from "../../appstore/slices/uiSlice";

const CourseTopicsSidebar = ({ courseId: propCourseId }) => {
  const params = useParams();
  const courseId = propCourseId || params.courseId;
  const isSidebarOpen = useSelector(selectIsSidebarOpen);

  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!courseId) {
      setTopics([]);
      return;
    }

    setLoading(true);
    setError(null);

    topicService.getTopicsByCourseId(courseId)
      .then((response) => {
        if (response && Array.isArray(response.topics)) {
          setTopics(response.topics);
        } else if (Array.isArray(response)) {
          setTopics(response);
        } else {
          setTopics([]);
          setError("Unexpected response format");
        }
      })
      .catch((err) => setError(err.message || "Failed to load topics"))
      .finally(() => setLoading(false));
  }, [courseId]);

  if (!courseId) return null;
  if (loading) return <p className="p-2">Loading topics...</p>;
  if (error) return <p className="p-2 text-red-600">Error: {error}</p>;
  if (topics.length === 0) return <p className="p-2 text-gray-500">No topics found for this course.</p>;

  return (
    <nav className="h-full overflow-y-auto bg-base-200 mt-20">

      {isSidebarOpen && (
        <h3 className="font-semibold mb-2 px-3 pt-3">  <div className="divider">Topics</div>
</h3>
      )}
    {isSidebarOpen ? (
      // Sidebar Open: Show topic names
      <ul className="menu p-2 w-full rounded-box bg-base-300">
        {topics.map((topic, idx) => (
          <li key={topic.id} className="mb-1 last:mb-0">
            <NavLink
              to={`/courses/${courseId}/${topic.id}`}
              className={({ isActive }) =>
                "menu-link w-full flex items-center px-4 py-2 rounded-lg transition-colors duration-150" +
                (isActive
                  ? " bg-primary text-primary-content font-semibold shadow"
                  : " ")
              }
              title={topic.name}
            >
              {topic.name}
            </NavLink>
          </li>
        ))}
      </ul>
    ) : (
      // Sidebar Closed: Show only numbers
      <ul className="menu p-1 w-full rounded-box bg-base-300">
        {topics.map((topic, idx) => (
          <li key={topic.id} className="mb-1 last:mb-0">
            <NavLink
              to={`/courses/${courseId}/${topic.id}`}
              className={({ isActive }) =>
                "menu-link w-full flex items-center justify-center px-2 py-2 rounded-lg transition-colors duration-150" +
                (isActive
                  ? " bg-primary text-primary-content font-semibold shadow"
                  : " ")
              }
              title={topic.name} // Tooltip for accessibility
            >
              {idx + 1}
            </NavLink>
          </li>
        ))}
      </ul>
    )}
    </nav>
  );
};

export default CourseTopicsSidebar;
