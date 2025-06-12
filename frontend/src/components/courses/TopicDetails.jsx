import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import topicService from "../../services/topicService";
import MDEditor from "@uiw/react-md-editor";
import { useSelector } from "react-redux";
import { selectUserRole } from "../../appstore/slices/authSlice";
import { selectIsDark } from "../../appstore/slices/uiSlice";
import { Edit, Save, X } from "lucide-react";
import initialMd from "../../data/samplemd.md?raw"; // <--- Import as raw text

const TopicDetail = () => {
  const { topicId } = useParams();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editMode, setEditMode] = useState(false);
  // Use initialMd as default
  const [content, setContent] = useState(initialMd);
  const [saving, setSaving] = useState(false);

  const userRole = useSelector(selectUserRole);
  const isDark = useSelector(selectIsDark);

  useEffect(() => {
    setLoading(true);
    setError(null);
    topicService
      .getTopicById(topicId)
      .then((data) => {
        setTopic(data);
        setContent(data.content || initialMd); // fallback to initialMd if no content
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

  if (loading) return <p>Loading topic details...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;
  if (!topic) return <p>Topic not found</p>;

  const colorMode = isDark ? "dark" : "light";

  return (
    <div className="w-full mx-auto p-4">
      <h3 className="text-lg font-semibold mb-2">{topic.name}</h3>
      {userRole === "admin" && (
        <div className="mb-4">
          {!editMode ? (
            <button
              className="btn btn-primary btn-sm mb-2 flex items-center gap-1"
              onClick={() => setEditMode(true)}
            >
              <Edit size={18} /> Edit Content (Markdown)
            </button>
          ) : (
            <div className="mb-2">
              <MDEditor
                value={content}
                onChange={setContent}
                className=" w-full"
                preview="edit"
                data-color-mode={colorMode}
                textareaProps={{
                  placeholder: "Write your markdown content here...",
                  autoFocus: true,
                }}
              />
              <div className="flex gap-2 mt-2">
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
        </div>
      )}
      {!editMode && (
        <div  data-color-mode={colorMode} className=" max-w-fit ">
          <MDEditor.Markdown
            source={topic.content}
            style={{ background: "transparent" }}
            className=" text-wrap porse"
           
          />
        </div>
      )}
    </div>
  );
};

export default TopicDetail;
