import React, { useEffect, useState } from "react";
import { Link, useParams, NavLink } from "react-router"; // updated import
import topicService from "../../services/topicService";

const CourseTopicsSidebar = ({ courseId: propCourseId }) => {
  const params = useParams();
  const courseId = propCourseId || params.courseId;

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

  if (!courseId) {
    return null;
  }

  if (loading) {
    return <p className="p-4">Loading topics...</p>;
  }

  if (error) {
    return <p className="p-4 text-red-600">Error: {error}</p>;
  }

  if (topics.length === 0) {
    return <p className="p-4 text-gray-500">No topics found for this course.</p>;
  }

  return (
    <nav className="p-4 overflow-y-auto max-h-full">
      <h3 className="font-semibold mb-2">Topics</h3>
      <ul className="menu bg-base-200">
        {topics.map((topic) => {

          return (
            <li key={topic.id}>
              <NavLink
                to={`/manage-courses/${courseId}/${topic.id}`} // Removed "topics" from path
                activeClassName="menu-active"
              >
                {topic.name}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default CourseTopicsSidebar;
