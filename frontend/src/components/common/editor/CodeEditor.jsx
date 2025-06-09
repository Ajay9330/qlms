import React, { useState, useEffect } from "react";
import { Editor } from "@monaco-editor/react";
import languageOptions from "./lang"; // your language options array
import { useSelector } from "react-redux";
import axios from "axios";
import { selectUserId } from "../../../appstore/slices/authSlice";

const CodeEditor = ({
  initialLanguage = "javascript",
  initialCode = '// Your code here\nconsole.log("Hello, world!");',
  onSaveSuccess,
}) => {
  const [language, setLanguage] = useState(initialLanguage);
  const [code, setCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isEdited, setIsEdited] = useState(false);

  const userId = useSelector(selectUserId);

  useEffect(() => {
    setLanguage(initialLanguage);
  }, [initialLanguage]);

  useEffect(() => {
    setCode(initialCode);
    setIsEdited(false); // reset edited status on initial code change
  }, [initialCode]);

  const handleSave = async () => {
    if (!userId) {
      setError("User not authenticated");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const payload = {  code, language, userId };
      await axios.post("/api/codes", payload);
      setSuccess("Code saved successfully");
      setIsEdited(false);
      if (onSaveSuccess) onSaveSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save code");
    } finally {
      setLoading(false);
    }
  };

  const onCodeChange = (val) => {
    setCode(val || "");
    setIsEdited(true);
  };

  return (
    <div className=" flex h-full flex-col p-6 bg-base-300 rounded-lg shadow-lg mx-auto text-base-content">

      <div className="mb-4 flex items-center gap-4">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-outline btn-primary m-1">
            Language: {languageOptions.find((opt) => opt.value === language)?.label || language}
            <svg
              className="ml-2 h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="dropdown-content h-40 menu p-2 shadow bg-base-200  rounded-box w-52 overflow-auto"
          >
            {languageOptions.map(({ value, label }) => (
              <li key={value}>
                <button
                  type="button"
                  className={`w-full text-left ${value === language ? "menu-active" : ""}`}
                  onClick={() => setLanguage(value)}
                  disabled={loading}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={handleSave}
          disabled={!isEdited || loading}
          className={`btn btn-primary ${loading ? "loading" : ""}`}
          aria-disabled={!isEdited || loading}
        >
          Save
        </button>
      </div>

      <Editor
        className="flex-1 "
        language={language}
        value={code}
        onChange={onCodeChange}
        theme="vs-dark"
        options={{ minimap: { enabled: false } }}
      />

      {error && <p className="mt-3 text-error">{error}</p>}
      {success && <p className="mt-3 text-success">{success}</p>}
    </div>
  );
};

export default CodeEditor;
