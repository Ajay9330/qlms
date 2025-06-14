import React, { useState, useEffect } from "react";
import { Editor } from "@monaco-editor/react";
import languageOptions from "./lang";
import { Save, Plus, CalendarCheck, History, Code2 } from "lucide-react";

// Helper to format ISO date strings
function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleString();
}

const CodeEditor = ({
  code: initialCodeObj,
  isNew = false,
  onSave,
  onSaveSuccess,
  onCancel,
  userId,
  topicId,
}) => {
  const [codeSnippet, setCodeSnippet] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isEdited, setIsEdited] = useState(isNew);

  // Metadata
  const createdAt = initialCodeObj?.createdAt;
  const updatedAt = initialCodeObj?.updatedAt;

  useEffect(() => {
    if (initialCodeObj) {
      setCodeSnippet(initialCodeObj.codeSnippet || "");
      setLanguage(initialCodeObj.language || "javascript");
      setDescription(initialCodeObj.description || "");
      setIsEdited(false);
    } else {
      setCodeSnippet("");
      setLanguage("javascript");
      setDescription("");
      setIsEdited(isNew);
    }
  }, [initialCodeObj, isNew]);

  const handleSave = async () => {
    if (!onSave) {
      setError("Save functionality is not available.");
      return;
    }
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      // For create, do NOT send id; for update, send id
      const payload = {
        codeSnippet,
        language,
        description,
        topicId: topicId || initialCodeObj?.topicId || initialCodeObj?.topic?.id,
        userId: userId || initialCodeObj?.userId || initialCodeObj?.user?.id,
      };
      if (!isNew && initialCodeObj?.id) {
        payload.id = initialCodeObj.id;
      }
      await onSave(payload);
      setSuccess("Code saved successfully!");
      setIsEdited(false);
      if (onSaveSuccess) onSaveSuccess();
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Failed to save code");
    } finally {
      setLoading(false);
    }
  };

  if (!initialCodeObj && !isNew) {
    return <div className="p-4 text-gray-500">No code selected to display.</div>;
  }

  return (
    <div className="flex h-full flex-col p-6 bg-base-300 rounded-lg shadow-lg text-base-content">
      {/* Top row: language badge, save/cancel, date badges */}
      <div className="mb-4 flex flex-wrap items-center gap-4 justify-between">
        <div className="flex items-center gap-2">
          <span className="badge badge-outline badge-primary flex items-center gap-1">
            <Code2 size={14} /> {languageOptions.find(l => l.value === language)?.label || language}
          </span>
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline btn-primary btn-xs ml-2">
              Change
              <svg className="ml-1 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </label>
            <ul tabIndex={0} className="dropdown-content h-40 menu p-2 shadow bg-base-200 rounded-box w-52 overflow-auto z-10">
              {languageOptions.map(({ value, label }) => (
                <li key={value}>
                  <button
                    type="button"
                    className={`w-full text-left ${value === language ? "menu-active" : ""}`}
                    onClick={() => { setLanguage(value); setIsEdited(true); }}
                    disabled={loading}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="indicator">
            <button
              onClick={handleSave}
              disabled={!isEdited || loading}
              className={`btn btn-sm ${
                loading
                  ? "btn-ghost"
                  : error
                  ? "btn-error"
                  : isNew
                  ? "btn-success"
                  : "btn-primary"
              }`}
              aria-disabled={!isEdited || loading}
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-xs"></span> Saving...
                </>
              ) : error ? (
                <>
                  <Save size={16} className="mr-1" /> Retry
                </>
              ) : isNew ? (
                <>
                  <Plus size={16} className="mr-1" /> Create
                </>
              ) : (
                <>
                  <Save size={16} className="mr-1" /> Save
                </>
              )}
            </button>
            {/* DaisyUI signal */}
            <span
              className={`signal ${
                loading
                  ? "signal-neutral"
                  : error
                  ? "signal-error"
                  : isNew
                  ? "signal-success"
                  : "signal-info"
              }`}
            ></span>
          </div>
          {onCancel && (
            <button onClick={onCancel} disabled={loading} className="btn btn-ghost btn-sm">
              Cancel
            </button>
          )}
          {/* Date badges */}
          {!isNew && (
            <div className="flex flex-col sm:flex-row gap-2 text-xs whitespace-nowrap ml-2">
              <span className="badge badge-outline badge-info flex items-center gap-1">
                <CalendarCheck size={14} />
                {createdAt ? formatDate(createdAt) : "Not created"}
              </span>
              <span className="badge badge-outline badge-warning flex items-center gap-1">
                <History size={14} />
                {updatedAt ? formatDate(updatedAt) : "Not updated"}
              </span>
            </div>
          )}
        </div>
      </div>
      {/* Description */}
      <div className="mb-4">
        <input
          type="text"
          className="input input-bordered w-full"
          placeholder="Description (optional)"
          value={description}
          onChange={e => { setDescription(e.target.value); setIsEdited(true); }}
          disabled={loading}
        />
      </div>
      {/* Monaco Editor */}
      <Editor
        height="50vh"
        className="flex-1 "
        language={language}
        value={codeSnippet}
        onChange={val => { setCodeSnippet(val || ""); setIsEdited(true); }}
        theme="vs-dark"
        options={{ minimap: { enabled: false } }}
      />
      <div className="mt-3">
        {error && (
          <div className="alert alert-error flex items-center gap-2">
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="alert alert-success flex items-center gap-2">
            <span>{success}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeEditor;
