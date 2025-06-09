import React, { useState } from "react";
import topicService from "../../services/topicService";

const TopicForm = ({ courseId, onSuccess, onCancel }) => {
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      await topicService.createTopic({
        courseId,
        name,
        content,
      });
      onSuccess();
    } catch (err) {
      setError(err.message || "Failed to create topic");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-xl font-bold mb-2">Create New Topic</h3>

      {error && <p className="text-red-600">{error}</p>}

      <div>
        <label className="block font-semibold mb-1" htmlFor="name">
          Topic Name
        </label>
        <input
          id="name"
          type="text"
          className="input input-bordered w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={saving}
        />
      </div>

      <div>
        <label className="block font-semibold mb-1" htmlFor="content">
          Content
        </label>
        <textarea
          id="content"
          className="textarea textarea-bordered w-full"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={5}
          required
          disabled={saving}
        />
      </div>

      <div className="flex justify-end gap-4">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving..." : "Create"}
        </button>
      </div>
    </form>
  );
};

export default TopicForm;
