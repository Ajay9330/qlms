// src/components/CourseTopicEditor/views/CodeView.js

import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import CodeEditor from "../editor/CodeEditor";
import codeService from "../../../services/codeService";
import { selectUserId } from "../../../appstore/slices/authSlice";
import { Plus } from "lucide-react";

const CodeView = ({ topicId }) => {
  const userId = useSelector(selectUserId);
  const [codes, setCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddCode, setShowAddCode] = useState(false);

  const fetchCodes = () => {
    if (!topicId || !userId) {
      setCodes([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    codeService
      .getCodes({ userId, topicId })
      .then((res) => {
        setCodes(res.codes || (Array.isArray(res) ? res : []));
      })
      .catch((err) => {
        console.error("Failed to fetch code:", err);
        setError("Could not load code for this topic.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setShowAddCode(false);
    fetchCodes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId, userId]);

  const handleCreateCode = async (payload) => {
    await codeService.createCode(payload);
  };

  // Simplified handler: it just passes the payload through.
  const handleUpdateCode = async (payload) => {
    await codeService.updateCode(payload);
  };

  const handleSaveSuccess = () => {
    setShowAddCode(false);
    fetchCodes();
  };

  if (loading) return <div className="p-4 text-center">Loading Code...</div>;
  if (error) return <div className="p-4 text-error text-center">{error}</div>;

  return (
    <div>
      {!showAddCode && (
        <button className="btn btn-primary my-4" onClick={() => setShowAddCode(true)}>
          <Plus className="w-4 h-4 mr-2" /> Add New Code Snippet
        </button>
      )}

      {showAddCode && (
        <div className="mb-8 p-4 border border-dashed border-gray-400 rounded-lg bg-base-200">
          <h3 className="text-lg font-bold mb-2">Create a New Code Snippet</h3>
          <CodeEditor
            code={null}
            isNew
            onSave={handleCreateCode}
            onSaveSuccess={handleSaveSuccess}
            onCancel={() => setShowAddCode(false)}
          />
        </div>
      )}

      <div className="flex flex-col gap-6">
        {codes.map((codeObj) => (
          <CodeEditor
            key={codeObj.id}
            code={codeObj}
            // Pass the single-argument update handler directly.
            onSave={handleUpdateCode}
            onSaveSuccess={handleSaveSuccess}
          />
        ))}
      </div>
      
      {codes.length === 0 && !showAddCode && (
        <div className="p-4 text-center text-gray-500">
          No code snippets saved for this topic yet.
        </div>
      )}
    </div>
  );
};

export default CodeView;