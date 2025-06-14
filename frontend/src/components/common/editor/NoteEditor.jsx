import React, { useEffect, useState } from "react";
import MDEditor from "@uiw/react-md-editor";
import notesService from "../../../services/notesService";
import {
  FileText,
  Save,
  Plus,
  CalendarCheck,
  History,
} from "lucide-react";

// Helper to format ISO date strings
function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleString();
}

const NoteEditor = ({
  note: initialNoteObj,
  onSaveSuccess,
  onSave,        // Optional: for "add new" mode
  isNew = false, // Optional: true if adding new note
}) => {
  const [note, setNote] = useState(initialNoteObj?.note || "");
  const [title, setTitle] = useState(initialNoteObj?.title || "");
  const [id, setId] = useState(initialNoteObj?.id || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isEdited, setIsEdited] = useState(isNew);

  // For metadata
  const createdAt = initialNoteObj?.createdAt;
  const updatedAt = initialNoteObj?.updatedAt;

  // Update state if initialNoteObj changes
  useEffect(() => {
    setNote(initialNoteObj?.note || "");
    setTitle(initialNoteObj?.title || "");
    setId(initialNoteObj?.id || "");
    setIsEdited(isNew);
  }, [initialNoteObj, isNew]);

  const handleSave = async () => {
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const payload = { id, note, title };
      if (isNew && onSave) {
        await onSave(payload);
        setSuccess("Note created successfully");
      } else {
        await notesService.updateNote(payload);
        setSuccess("Note saved successfully");
      }
      setIsEdited(false);
      if (onSaveSuccess) onSaveSuccess();
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Failed to save note");
    } finally {
      setSaving(false);
    }
  };

  if (!id && !isNew) {
    return <div className="p-4 text-gray-500">No note selected.</div>;
  }

  return (
    <div className="p-4 flex flex-col gap-3 border rounded-lg bg-base-300">
      {/* --- Title/Save and Dates in a single row --- */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-2 flex-wrap">
        <div className="join max-w-lg w-full">
          <div className="flex items-center join-item px-2 bg-base-200">
            <FileText size={18} className=" mr-1" aria-hidden="true" />
            <input
              type="text"
              className="input input-bordered font-semibold join-item flex-1 bg-transparent border-0"
              placeholder="Note title"
              value={title}
              onChange={e => { setTitle(e.target.value); setIsEdited(true); }}
              disabled={saving}
              style={{ boxShadow: "none" }}
              aria-label="Note title"
            />
          </div>
          <button
            className={`btn join-item ${isNew ? "btn-success" : "btn-info"}`}
            onClick={handleSave}
            disabled={!isEdited || saving}
            aria-label={isNew ? "Create" : "Save "}
          >
            {saving ? (
              <span className="loading loading-spinner loading-xs"></span>
            ) : isNew ? (
              <>
                <Plus size={18} className="mr-1" /> Create
              </>
            ) : (
              <>
                <Save size={18} className="mr-1" /> 
              </>
            )}
          </button>
        </div>
        {/* Dates shown horizontally beside the join */}
        {!isNew && (createdAt || updatedAt) && (
          <div className="flex flex-col sm:flex-row gap-2 text-xs whitespace-nowrap mt-2 sm:mt-0">
            {createdAt && (
              <span className="badge badge-outline badge-info flex items-center gap-1">
                <CalendarCheck size={14} /> {formatDate(createdAt)}
              </span>
            )}
            {updatedAt && (
              <span className="badge badge-success flex items-center gap-1">
                <History size={14} /> {formatDate(updatedAt)}
              </span>
            )}
          </div>
        )}
      </div>

      {/* --- Markdown Editor --- */}
      <MDEditor
        // className=""
        highlightEnable={true}
        value={note}
        onChange={val => { setNote(val); setIsEdited(true); }}
        height={350}
        autoFocus={true}
        autoFocusEnd={true}
        visibleDragbar={false}
        
      />

      {error && (
        <div className="alert alert-error flex items-center gap-2 mt-3">
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="alert alert-success flex items-center gap-2 mt-3">
          <span>{success}</span>
        </div>
      )}
    </div>
  );
};

export default NoteEditor;
