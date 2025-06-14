import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import topicService from "../../services/topicService";
import TopicForm from "./TopicForm";
import { useSelector } from "react-redux";
import { selectUserRole } from "../../appstore/slices/authSlice";

const CourseTopics = () => {
  const { courseId } = useParams();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const role = useSelector(selectUserRole);
  // ──────────────────────────────────────────────────────────
  // Helpers
  // ──────────────────────────────────────────────────────────
  const fetchTopics = () => {
    setLoading(true);
    setError(null);

    topicService
      .getTopicsByCourseId(courseId)
      .then((res) => {
        if (res && Array.isArray(res.topics)) {
          setTopics(res.topics);
          if (res.statusCode === 204) setError(res.message);
        } else if (Array.isArray(res)) {
          setTopics(res);
        } else {
          setTopics([]);
          setError("Unexpected response format");
        }
      })
      .catch((err) => setError(err.message || "Failed to load topics"))
      .finally(() => setLoading(false));
  };

  const formatDate = (raw) => {
    const date = new Date(raw || "2025-01-01"); // dummy fallback
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  useEffect(() => fetchTopics(), [courseId]);

  const handleCreateSuccess = () => {
    fetchTopics();
    setShowForm(false);
  };

  // ──────────────────────────────────────────────────────────
  // Render
  // ──────────────────────────────────────────────────────────
  return (
    <div className="space-y-6 px-4 sm:px-6 lg:px-8">
      {/* header */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold ">
          Topics for Course&nbsp;
         
        </h2>
        {role=="admin" &&
        <button  onClick={() => setShowForm(true)} className="btn btn-primary btn-sm">
        + Create Topic
      </button>
        }

      </div>

      {/* states */}
      {loading && <p className="italic">Loading topics…</p>}
      {error && <p className="text-error">{error}</p>}
      {!loading && !error && topics.length === 0 && (
        <p className="text-gray-500 dark:text-gray-400">No topics available for this course.</p>
      )}

      {/* topic grid */}
      {!loading && !error && topics.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic, idx) => (
            <div
              key={topic.id}
              className="tooltip tooltip-info w-full"
              data-tip={`Topic #${idx + 1}: ${topic.name}\nCreated: ${formatDate(
                topic.createdAt
              )}\nClick to manage →`}
            >
              <Link
                to={`/courses/${courseId}/${topic.id}`}
                className="relative card bg-base-100 border
                           shadow-md hover:shadow-2xl transition
                           hover:border-blue-500 dark:hover:border-blue-400 group"
              >
                {/* index badge */}
                <div className="badge badge-secondary badge-lg absolute -top-3 -left-3">
                  {idx + 1}
                </div>

                <div className="card-body">
                  <h3 className="card-title text-xl  group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {topic.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Created on: {formatDate(topic.createdAt)}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* modal */}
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
