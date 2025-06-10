import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import topicService from "../../services/topicService";
import SimpleMDE from "react-simplemde-editor";
import "easymde/dist/easymde.min.css";
import ReactMarkdown from "react-markdown";
import { useSelector } from "react-redux";
import { selectUserRole } from "../../appstore/slices/authSlice";
import { Edit, Save, X } from "lucide-react";

const TopicDetail = () => {
  const { topicId } = useParams();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editMode, setEditMode] = useState(false);
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  const userRole = useSelector(selectUserRole);

  // Ref to store the editor instance
  const mdeInstanceRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    topicService.getTopicById(topicId)
      .then((data) => {
        setTopic(data);
        setContent(data.content || "");
      })
      .catch(err => setError(err.message || "Failed to load topic"))
      .finally(() => setLoading(false));
  }, [topicId]);

  // Focus the editor when entering edit mode
  useEffect(() => {
    if (editMode && mdeInstanceRef.current) {
      setTimeout(() => {
        mdeInstanceRef.current.codemirror.focus();
      }, 0);
    }
  }, [editMode]);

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

  return (
    <article className="w-full mx-auto p-4">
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
              <SimpleMDE
                value={content}
                onChange={setContent}
                options={{ spellChecker: false, minHeight: "200px" }}
                getMdeInstance={instance => {
                  mdeInstanceRef.current = instance;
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
                    setContent(topic.content);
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
        <div className="prose ">
          <ReactMarkdown>{topic.content}</ReactMarkdown>
        </div>
      )}
    </article>
  );
};

export default TopicDetail;
