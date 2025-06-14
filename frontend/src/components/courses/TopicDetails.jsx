import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import topicService from "../../services/topicService";
import MDEditor from "@uiw/react-md-editor";
import { useSelector, useDispatch } from "react-redux";
import { selectUserRole } from "../../appstore/slices/authSlice";
import { selectIsDark } from "../../appstore/slices/uiSlice";
import { Edit, Save, X, StickyNote, Code2, Eye } from "lucide-react";
import initialMd from "../../data/samplemd.md?raw";
import { openPopup } from "../../appstore/slices/popupSlice";

const TopicDetail = () => {
  const { courseId, topicId } = useParams();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editMode, setEditMode] = useState(false);
  const [content, setContent] = useState(initialMd);
  const [saving, setSaving] = useState(false);

  const userRole = useSelector(selectUserRole);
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
      })
      .catch((err) => setError(err.message || "Failed to load topic"))
      .finally(() => setLoading(false));
  }, [topicId]);

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      await topicService.updateTopic(topicId, {
        name: topic.name,
        content: content,
      });
      setTopic({ ...topic, content });
      setEditMode(false);
    } catch (e) {
      setError(e.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleOpenPopup = (tab) => {
    dispatch(openPopup({ courseId, topicId, tab }));
    console.log(topicId)
  };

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
      <div className="flex sticky top-0 bg-base-200 border-2 border-b-0 border-black/5 p-2 z-[1] justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-primary">{topic.name}</h3>
          <div className="text-xs text-gray-500 mt-1">
            <span className="mr-4">Course ID: <span className="font-mono">{courseId}</span></span>
            <span>Topic ID: <span className="font-mono">{topicId}</span></span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            className="btn btn-ghost btn-xs flex items-center gap-1"
            title="Add Notes"
            onClick={() => handleOpenPopup("note")}
          >
            <StickyNote size={18} /> <span className="hidden sm:inline">Add Notes</span>
          </button>
          <button
            className="btn btn-ghost btn-xs flex items-center gap-1"
            title="Add Code"
            onClick={() => handleOpenPopup("code")}
          >
            <Code2 size={18} /> <span className="hidden sm:inline">Add Code</span>
          </button>
          <button
            className="btn btn-ghost btn-xs flex items-center gap-1"
            title="View"
            onClick={() => handleOpenPopup("view")}
          >
            <Eye size={18} /> <span className="hidden sm:inline">View</span>
          </button>
          {!editMode && userRole === "admin" && (
            <button
              className="btn btn-primary btn-sm flex items-center gap-1"
              onClick={() => setEditMode(true)}
            >
              <Edit size={18} /> Edit
            </button>
          )}
        </div>
      </div>
      <div>
        {userRole === "admin" && editMode && (
          <div className="flex flex-col h-[85vh]">
            <MDEditor
              value={content}
              onChange={setContent}
              className="w-full flex-1"
              data-color-mode={colorMode}
            />
            <div className="flex gap-2 mt-4">
              <button
                className="btn btn-success btn-sm flex items-center gap-1"
                onClick={handleSave}
                disabled={saving}
              >
                <Save size={18} /> {saving ? "Saving..." : "Save"}
              </button>
              <button
                className="btn btn-ghost btn-sm flex items-center gap-1"
                onClick={() => {
                  setEditMode(false);
                  setContent(topic.content || initialMd);
                }}
              >
                <X size={18} /> Cancel
              </button>
            </div>
          </div>
        )}

        {!editMode && topic.content && topic.content.trim() !== "" && (
          <div
            data-color-mode={colorMode}
            className="max-w-none rounded-lg"
          >
            <MDEditor.Markdown source={topic.content} className="w-full p-4" />
          </div>
        )}
      </div>
    </div>
  );
};

export default TopicDetail;
