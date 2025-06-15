import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import topicService from "../../services/topicService";
import courseService from "../../services/courseService";
import checklistService from "../../services/checklistService";
import TopicForm from "./TopicForm";
import { useSelector } from "react-redux";
import { selectUserRole, selectUserEmail } from "../../appstore/slices/authSlice";
import { BookOpen, CheckCircle, Circle, Calendar } from "lucide-react";

const CourseTopics = () => {
  const { courseId } = useParams();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [checklist, setChecklist] = useState({});
  const [checkLoading, setCheckLoading] = useState(false);
  const [course, setCourse] = useState(null);

  const role = useSelector(selectUserRole);
  const userEmail = useSelector(selectUserEmail);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await courseService.getCourseById(courseId);
        setCourse(res.course || res);
      } catch {
        setCourse(null);
      }
    };
    fetchCourse();
  }, [courseId]);

  const fetchTopics = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await topicService.getTopicsByCourseId(courseId);
      if (res && Array.isArray(res.topics)) {
        setTopics(res.topics);
        if (res.statusCode === 204) setError(res.message);
      } else if (Array.isArray(res)) {
        setTopics(res);
      } else {
        setTopics([]);
        setError("Unexpected response format");
      }
    } catch (err) {
      setError(err.message || "Failed to load topics");
    } finally {
      setLoading(false);
    }
  };

  const fetchChecklist = async () => {
    setCheckLoading(true);
    try {
      const data = await checklistService.getCourseTopicStatuses(courseId);
      const checkedIds = Array.isArray(data.codes)
        ? data.codes.map((item) => item.topic?.id).filter(Boolean)
        : [];
      const checklistMap = {};
      checkedIds.forEach((id) => (checklistMap[id] = true));
      setChecklist(checklistMap);
    } catch {
      setChecklist({});
    } finally {
      setCheckLoading(false);
    }
  };

  useEffect(() => {
    fetchTopics();
    fetchChecklist();
  }, [courseId]);

  const handleCreateSuccess = () => {
    fetchTopics();
    setShowForm(false);
  };

  const handleCheck = async (topicId) => {
    await checklistService.markChecked({ topicId, courseId });
    setChecklist((prev) => ({
      ...prev,
      [topicId]: true,
    }));
  };

  const handleUncheck = async (topicId) => {
    await checklistService.markUnChecked(topicId);
    setChecklist((prev) => {
      const updated = { ...prev };
      delete updated[topicId];
      return updated;
    });
  };

  const isAdmin = role === "admin";
  const isTeacher = role === "teacher";
  const isStudent = role === "student";
  const isAssignedTeacher =
    isTeacher &&
    course &&
    course.teacher &&
    course.teacher.email &&
    userEmail &&
    course.teacher.email.toLowerCase() === userEmail.toLowerCase();

  const canCreateTopic = isAdmin || isAssignedTeacher;

  const formatDate = (raw) => {
    const date = new Date(raw || "2025-01-01");
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold flex items-center gap-2">
          <BookOpen className="w-7 h-7 text-primary" />
          Topics for Course&nbsp;
          <span className="text-primary">{course?.title || ""}</span>
        </h2>
        {canCreateTopic && (
          <button onClick={() => setShowForm(true)} className="btn btn-primary btn-sm">
            + Create Topic
          </button>
        )}
      </div>

      {loading && <p className="italic">Loading topics…</p>}
      {error && <p className="text-error">{error}</p>}
      {!loading && !error && topics.length === 0 && (
        <p className="text-gray-500 dark:text-gray-400">No topics available for this course.</p>
      )}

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
              <div className="card bg-base-100 border shadow-md hover:shadow-2xl transition hover:border-blue-500 dark:hover:border-blue-400 group">
                <div className="flex items-center justify-between px-4 pt-2">
                  <div className="flex items-center gap-1">
                    <span className="badge badge-secondary badge-lg">
                      {idx + 1}
                    </span>
                  </div>
                  {isStudent && (
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        className="checkbox checkbox-success"
                        checked={!!checklist[topic.id]}
                        disabled={checkLoading}
                        onChange={async (e) =>
                          e.target.checked
                            ? await handleCheck(topic.id)
                            : await handleUncheck(topic.id)
                        }
                        title={
                          checklist[topic.id]
                            ? "Mark as not completed"
                            : "Mark as completed"
                        }
                      />
         
                    </label>
                  )}
                </div>
                <Link to={`/courses/${courseId}/${topic.id}`} className="block">
                  <div className="items-center justify-between p-2 flex flex-col gap-1">
                    <h3 className="card-title text-xl group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {topic.name}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 mt-1">
                      <Calendar className="w-4 h-4" />
                      <span>
                        Created on: {formatDate(topic.createdAt)}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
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
