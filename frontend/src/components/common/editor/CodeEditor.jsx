// src/components/CourseTopicEditor/editor/CodeEditor.js

import React, { useState, useEffect } from "react";
import { Editor } from "@monaco-editor/react";
import languageOptions from "./lang";

const CodeEditor = ({
  code: initialCodeObj,
  isNew = false,
  onSave,
  onSaveSuccess,
  onCancel,
}) => {
  const [codeSnippet, setCodeSnippet] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [description, setDescription] = useState("");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isEdited, setIsEdited] = useState(isNew);

  useEffect(() => {
    if (initialCodeObj) {
      setCodeSnippet(initialCodeObj.codeSnippet || "");
      setLanguage(initialCodeObj.language || "javascript");
      setDescription(initialCodeObj.description || "");
      setTitle(initialCodeObj.title || "");
      setIsEdited(false);
    } else {
      setCodeSnippet("");
      setLanguage("javascript");
      setDescription("");
      setTitle("");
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
      const payload = {
        id: initialCodeObj?.id, // <-- **THE FIX**: Include ID for updates
        codeSnippet,
        language,
        description,
        title,
      };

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
    <div className="flex h-full flex-col p-6 bg-base-300 rounded-lg shadow-lg  text-base-content">
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-outline btn-primary m-1">
            Language: {languageOptions.find((opt) => opt.value === language)?.label || language}
            <svg className="ml-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </label>
          <ul tabIndex={0} className="dropdown-content h-40 menu p-2 shadow bg-base-200 rounded-box w-52 overflow-auto z-10">
            {languageOptions.map(({ value, label }) => (
              <li key={value}>
                <button type="button" className={`w-full text-left ${value === language ? "menu-active" : ""}`} onClick={() => { setLanguage(value); setIsEdited(true); }} disabled={loading}>{label}</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-grow flex items-center gap-2">
            <button
              onClick={handleSave}
              disabled={!isEdited || loading}
              className={`btn btn-primary ${loading ? "loading" : ""}`}
              aria-disabled={!isEdited || loading}
            >
              Save
            </button>
            {onCancel && (
              <button onClick={onCancel} disabled={loading} className="btn btn-ghost">
                Cancel
              </button>
            )}
        </div>
      </div>
      <div className="mb-4 flex flex-col gap-2">
        <input type="text" className="input input-bordered w-full" placeholder="Title" value={title} onChange={e => { setTitle(e.target.value); setIsEdited(true); }} disabled={loading} />
        <input type="text" className="input input-bordered w-full" placeholder="Description (optional)" value={description} onChange={e => { setDescription(e.target.value); setIsEdited(true); }} disabled={loading} />
      </div>
      <Editor
        height="50vh"
        className="flex-1 border border-gray-600 rounded"
        language={language}
        value={codeSnippet}
        onChange={val => { setCodeSnippet(val || ""); setIsEdited(true); }}
        theme="vs-dark"
        options={{ minimap: { enabled: false } }}
      />
      <div className="mt-3">
        {error && <p className="text-error">{error}</p>}
        {success && <p className="text-success">{success}</p>}
      </div>
    </div>
  );
};

export default CodeEditor;