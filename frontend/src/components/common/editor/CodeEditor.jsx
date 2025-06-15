import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Editor } from "@monaco-editor/react";
import languageOptions from "./lang";
import { selectUserEmail, selectUserRole, selectUserId } from "../../../appstore/slices/authSlice";
import { Save, Plus, CalendarCheck, History, Code2, CircleUser } from "lucide-react";

// Helper to format ISO date strings
function formatDate(dateStr) {
  if (!dateStr) return "N/A";
  const d = new Date(dateStr);
  return d.toLocaleString();
}

const roleBadgeClass = (role) => {
  switch (role) {
    case 'ADMIN':   return 'badge-error badge-outline';
    case 'TEACHER': return 'badge-secondary badge-outline';
    case 'STUDENT': return 'badge-accent badge-outline';
    default:        return 'badge-ghost';
  }
};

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

  const loggedInUserEmail = useSelector(selectUserEmail);
  const loggedInUserRole = useSelector(selectUserRole);
  const loggedInUserId = useSelector(selectUserId);

  const isOwner =
    (loggedInUserEmail && initialCodeObj?.user?.email === loggedInUserEmail) ||
    (loggedInUserId && initialCodeObj?.user?.id === loggedInUserId);

  const isAdmin = loggedInUserRole === 'admin';
  const canEdit = isNew || isAdmin || isOwner;

  const codeOwner = initialCodeObj?.user;
  const createdAt = initialCodeObj?.createdAt;
  const updatedAt = initialCodeObj?.updatedAt;

  useEffect(() => {
    if (initialCodeObj) {
      setCodeSnippet(initialCodeObj.codeSnippet || "");
      setLanguage(initialCodeObj.language || "javascript");
      setDescription(initialCodeObj.description || "");
      setIsEdited(false);
    } else {
      setCodeSnippet("// Start coding...");
      setLanguage("javascript");
      setDescription("");
      setIsEdited(isNew);
    }
  }, [initialCodeObj, isNew]);

  const handleSave = async () => {
    if (!canEdit) {
      setError("You do not have permission to save this code.");
      return;
    }
    if (!onSave) {
      setError("Save functionality is not available.");
      return;
    }
    setLoading(true);
    setError("");
    setSuccess("");
    try {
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

  // Highlight if this is my code
  const highlightClass = isOwner
    ? "outline outline-2 outline-accent bg-accent/5 shadow-lg shadow-primary/10"
    : "";

  return (
    <div className={`flex h-[75vh] flex-col gap-4 bg-base-100 rounded-lg text-base-content ${highlightClass}`}>
      {/* Top row: Header content */}
      <div className="flex flex-wrap items-start gap-4 justify-between px-4 pt-4">
        {/* Left side: Owner and Language */}
        <div className="flex items-center gap-4">
          {codeOwner && (
            <div className="flex items-center gap-2" title={`Owned by ${isOwner ? "Me" : codeOwner.name}`}>
              <CircleUser className="w-5 h-5 text-base-content/70" />
              <div>
                <div className="font-semibold text-sm">
                  {isOwner ? (
                    <span className="text-accent font-bold">Me</span>
                  ) : (
                    codeOwner.name
                  )}
                  {isOwner && (
                    <span className="badge badge-xs badge-primary badge-outline ml-2 animate-pulse">
                      My Code
                    </span>
                  )}
                </div>
                <div className={`badge badge-xs capitalize ${roleBadgeClass(codeOwner.role)}`}>
                  {codeOwner.role?.toLowerCase()}
                </div>
              </div>
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="badge badge-outline badge-primary flex items-center gap-1">
              <Code2 size={14} /> {languageOptions.find(l => l.value === language)?.label || language}
            </span>
            <div className="dropdown">
              <label tabIndex={0} className="btn btn-outline btn-primary btn-xs" disabled={!canEdit || loading}>
                Change Language
              </label>
              <ul tabIndex={0} className="dropdown-content h-60 menu p-2 shadow bg-base-200 rounded-box w-52 overflow-auto z-50">
                {languageOptions.map(({ value, label }) => (
                  <li key={value}>
                    <button type="button" onClick={() => { setLanguage(value); setIsEdited(true); }}>{label}</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {/* Right side: Actions and Dates */}
        <div className="flex items-center gap-2 flex-wrap">
          {canEdit && (
            <button onClick={handleSave} disabled={!isEdited || loading} className={`btn btn-sm ${isNew ? "btn-success" : "btn-primary"}`}>
              {loading ? <span className="loading loading-spinner loading-xs"></span> : isNew ? <Plus size={16} /> : <Save size={16} />}
              {loading ? "Saving..." : isNew ? "Create" : "Save"}
            </button>
          )}
          {onCancel && (
            <button onClick={onCancel} disabled={loading} className="btn btn-ghost btn-sm">Cancel</button>
          )}
          {!isNew && (
            <div className="flex gap-2 text-xs ml-2">
              <span className="badge badge-outline badge-info flex items-center gap-1" title={`Created at ${formatDate(createdAt)}`}><CalendarCheck size={14} />{formatDate(createdAt).split(',')[0]}</span>
              <span className="badge badge-outline badge-warning flex items-center gap-1" title={`Last updated at ${formatDate(updatedAt)}`}><History size={14} />{formatDate(updatedAt).split(',')[0]}</span>
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <div className="px-4">
        <input
          type="text"
          className="input input-bordered w-full"
          placeholder="A brief description for your code snippet..."
          value={description}
          onChange={e => { setDescription(e.target.value); setIsEdited(true); }}
          disabled={!canEdit || loading}
        />
      </div>

      {/* Editor */}
      <div className="flex-1 px-4 pb-4">
        <div className="h-full w-full border border-base-300 rounded-md overflow-hidden">
          <Editor
            height="100%"
            language={language}
            value={codeSnippet}
            onChange={val => { setCodeSnippet(val || ""); setIsEdited(true); }}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              readOnly: !canEdit,
              fontSize: 14,
              scrollBeyondLastLine: false,
            }}
          />
        </div>
      </div>

      {/* Error/Success */}
      {(error || success) && (
        <div className="px-4 pb-2">
          {error && <div className="alert alert-error py-2">{error}</div>}
          {success && <div className="alert alert-success py-2">{success}</div>}
        </div>
      )}
    </div>
  );
};

export default CodeEditor;
