import React, { useEffect, useState } from "react";
import MDEditor from "@uiw/react-md-editor";
import notesService from "../../../services/notesService";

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

  // Only show "No note selected" if not in add mode and no id
  if (!id && !isNew) {
    return <div className="p-4 text-gray-500">No note selected.</div>;
  }

  return (
    <div className="p-4 max-w-2xl mx-auto flex flex-col gap-3">
      <input
        type="text"
        className="input input-bordered font-semibold"
        placeholder="Note title"
        value={title}
        onChange={e => { setTitle(e.target.value); setIsEdited(true); }}
        disabled={saving}
      />
      <MDEditor
        value={note}
        onChange={val => { setNote(val); setIsEdited(true); }}
        height={300}
        preview="edit"
        className="bg-base-100"
        textareaProps={{
          placeholder: "Write your note in Markdown...",
          disabled: saving,
        }}
      />
      <button
        className="btn btn-primary"
        onClick={handleSave}
        disabled={!isEdited || saving}
      >
        {saving ? "Saving..." : isNew ? "Create Note" : "Save Note"}
      </button>
      {error && <p className="mt-3 text-error">{error}</p>}
      {success && <p className="mt-3 text-success">{success}</p>}
    </div>
  );
};

export default NoteEditor;
