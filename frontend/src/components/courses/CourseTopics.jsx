import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router"; // use react-router-dom
import topicService from "../../services/topicService";
import TopicForm from "./TopicForm";

const CourseTopics = () => {
  const { courseId } = useParams();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showForm, setShowForm] = useState(false);

  const fetchTopics = () => {
    setLoading(true);
    setError(null);
    topicService.getTopicsByCourseId(courseId)
      .then((response) => {
        if (response && Array.isArray(response.topics)) {
          setTopics(response.topics);
          if (response.statusCode === 204) {
            setError(response.message);
          } else {
            setError(null);
          }
        } else if (Array.isArray(response)) {
          setTopics(response);
          setError(null);
        } else {
          setTopics([]);
          setError("Unexpected response format");
        }
      })
      .catch((err) => setError(err.message || "Failed to load topics"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchTopics();
  }, [courseId]);

  const handleCreateSuccess = () => {
    fetchTopics();
    setShowForm(false);
  };

  return (
    <div>
      <h2 className="flex justify-between items-center">
        Topics for Course {courseId}
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary btn-sm"
        >
          + Create Topic
        </button>
      </h2>

      {loading && <p>Loading topics...</p>}

      {error && <p className="text-red-600 my-4">{error}</p>}

      {!loading && !error && topics.length === 0 && (
        <p className="my-4">No topics available for this course.</p>
      )}

      {!loading && !error && topics.length > 0 && (
        <ul className="mt-4">
          {topics.map((topic) => (
            <li key={topic.id} className="mb-2">
              <Link
                to={`/manage-courses/${courseId}/${topic.id}`}
                className="text-blue-600 underline"
              >
                {topic.name}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {showForm && (
        <dialog open className="modal modal-open">
          <div className="modal-box max-w-md">
            <TopicForm
              courseId={courseId}
              onSuccess={handleCreateSuccess}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </dialog>
      )}
    </div>
  );
};

export default CourseTopics;
