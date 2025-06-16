import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import topicService from "../../services/topicService";
import MDEditor from "@uiw/react-md-editor";
import { useSelector, useDispatch } from "react-redux";
import { selectUserRole, selectUserEmail } from "../../appstore/slices/authSlice";
import { selectIsDark } from "../../appstore/slices/uiSlice";
import { Edit, Save, X, StickyNote, Code2, Eye, Calendar, Clock } from "lucide-react";
import initialMd from "../../data/samplemd.md?raw";
import { openPopup } from "../../appstore/slices/popupSlice";

function formatDateTime(dateString) {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  if (isNaN(date)) return "N/A";
  return (
    date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }) +
    " " +
    date.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  );
}

const TopicDetail = () => {
  const { courseId, topicId } = useParams();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editMode, setEditMode] = useState(false);
  const [content, setContent] = useState(initialMd);
  const [title, setTitle] = useState("");
  const [saving, setSaving] = useState(false);

  const userRole = useSelector(selectUserRole);
  const userEmail = useSelector(selectUserEmail);
  const isDark = useSelector(selectIsDark);
  const dispatch = useDispatch();

  useEffect(() => {
    setLoading(true);
    setError(null);
    topicService
      .getTopicById(topicId)
      .then((data) => {
        setTopic(data);
        setContent(data.content || initialMd);
        setTitle(data.name || "");
      })
      .catch((err) => setError(err.message || "Failed to load topic"))
      .finally(() => setLoading(false));
  }, [topicId, courseId]);

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      await topicService.updateTopic(topicId, {
        name: title,
        content: content,
      });
      setTopic({ ...topic, name: title, content });
      setEditMode(false);
    } catch (e) {
      setError(e.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleOpenPopup = (tab) => {
    dispatch(openPopup({ courseId, topicId, tab }));
  };

  // Permission logic
  const isAdmin = userRole === "admin";
  const isTeacher = userRole === "teacher";
  const isAssignedTeacher =
    isTeacher &&
    topic &&
    topic.course &&
    topic.course.teacher &&
    topic.course.teacher.email &&
    userEmail &&
    topic.course.teacher.email.toLowerCase() === userEmail.toLowerCase();

  const canEdit = isAdmin || isAssignedTeacher;

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner text-primary"></span>
        <span className="ml-2 text-lg">Loading topic details...</span>
      </div>
    );
  if (error)
    return (
      <div className="alert alert-error shadow-lg my-8 mx-auto max-w-lg">
        <span>Error: {error}</span>
      </div>
    );
  if (!topic)
    return (
      <div className="alert alert-warning shadow-lg my-8 mx-auto">
        <span>Topic not found</span>
      </div>
    );

  const colorMode = isDark ? "dark" : "light";

  return (
    <div className="w-full">
      {/* Header with IDs and actions */}
      <div className="flex bg-base-200 border-2 border-b-0 border-black/5 p-2 z-[1] justify-between items-center">
        <div>
          {editMode && canEdit ? (
            <input
              className="input input-lg input-bordered font-bold text-2xl text-primary bg-base-100"
              value={title}
              onChange={e => setTitle(e.target.value)}
              maxLength={128}
              disabled={saving}
              autoFocus
              placeholder="Enter topic title"
            />
          ) : (
            <h3 className="text-2xl font-bold text-primary">{topic.name}</h3>
          )}
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <span className="badge badge-outline badge-info flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDateTime(topic.createdAt)}
            </span>
            <span className="badge badge-outline badge-secondary flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {formatDateTime(topic.updatedAt)}
            </span>
            <span className="badge badge-outline badge-accent">
              ID: {topic.id}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          { userRole !="admin" &&
          <>
          <button
            className="btn btn-ghost btn-xs btn-soft flex items-center gap-1"
            title="Add Notes"
            onClick={() => handleOpenPopup("note")}
          >
            <StickyNote size={18} /> <span className="hidden sm:inline">Add Notes</span>
          </button>
          <button
            className="btn btn-ghost btn-xs btn-soft flex items-center gap-1"
            title="Add Code"
            onClick={() => handleOpenPopup("code")}
          >
            <Code2 size={18} /> <span className="hidden sm:inline">Add Code</span>
          </button>
          <button
            className="btn btn-ghost btn-xs btn-soft flex items-center gap-1"
            title="View"
            onClick={() => handleOpenPopup("view")}
          >
            <Eye size={18} /> <span className="hidden sm:inline">View</span>
          </button>
          </>
          }
          {!editMode && canEdit && (
            <button
              className="btn btn-primary btn-sm btn-soft flex items-center gap-1"
              onClick={() => setEditMode(true)}
            >
              <Edit size={18} /> Edit
            </button>
          )}
        </div>
      </div>
      <div>
        {canEdit && editMode && (
          <div className="flex flex-col h-[83vh] p-2">
            <MDEditor
              value={content}
              onChange={setContent}
              className="w-full flex-1"
              data-color-mode={colorMode}
            />
            <div className="flex gap-2 mt-4">
              <button
                className="btn btn-success btn-sm btn-soft flex items-center gap-1"
                onClick={handleSave}
                disabled={saving}
              >
                <Save size={18} /> {saving ? "Saving..." : "Save"}
              </button>
              <button
                className="btn btn-ghost btn-sm btn-soft flex items-center gap-1"
                onClick={() => {
                  setEditMode(false);
                  setContent(topic.content || initialMd);
                  setTitle(topic.name || "");
                }}
              >
                <X size={18} /> Cancel
              </button>
            </div>
          </div>
        )}

        {!editMode && topic.content && topic.content.trim() !== "" && (
          <div data-color-mode={colorMode} className="max-w-none rounded-lg">
            <MDEditor.Markdown source={topic.content} className="w-full p-4" />
          </div>
        )}
      </div>
    </div>
  );
};

export default TopicDetail;
