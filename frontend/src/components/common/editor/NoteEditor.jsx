import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import MDEditor from "@uiw/react-md-editor";
import notesService from "../../../services/notesService";
import { selectUserEmail, selectUserRole } from "../../../appstore/slices/authSlice";
import {
  FileText,
  Save,
  Plus,
  CalendarCheck,
  History,
  CircleUser,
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
  onSave,        // For "add new" mode
  isNew = false,
}) => {
  const [note, setNote] = useState(initialNoteObj?.note || "");
  const [title, setTitle] = useState(initialNoteObj?.title || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isEdited, setIsEdited] = useState(isNew);

  // Get logged-in user's data for authorization check
  const loggedInUserEmail = useSelector(selectUserEmail);
  const loggedInUserRole = useSelector(selectUserRole);

  // Determine if the current user has permission to edit
  const isOwner = loggedInUserEmail && initialNoteObj?.user?.email === loggedInUserEmail;
  const isAdmin = loggedInUserRole === 'admin';
  const canEdit = isNew || isAdmin || isOwner;

  // Metadata
  const noteOwner = initialNoteObj?.user;
  const createdAt = initialNoteObj?.createdAt;
  const updatedAt = initialNoteObj?.updatedAt;

  useEffect(() => {
    setNote(initialNoteObj?.note || "");
    setTitle(initialNoteObj?.title || "");
    setIsEdited(isNew);
  }, [initialNoteObj, isNew]);

  const handleSave = async () => {
    if (!canEdit) {
      setError("You do not have permission to save this note.");
      return;
    }
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      // Use the injected onSave for new notes, or the service for updates
      if (isNew && onSave) {
        await onSave({ title, note });
      } else {
        await notesService.updateNote({ id: initialNoteObj.id, title, note });
      }
      setSuccess("Note saved successfully!");
      setIsEdited(false);
      if (onSaveSuccess) onSaveSuccess();
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Failed to save note");
    } finally {
      setSaving(false);
    }
  };

  const roleClass = (userRole) => {
    switch (userRole) {
      case 'ADMIN': return 'badge-error';
      case 'TEACHER': return 'badge-secondary';
      case 'STUDENT': return 'badge-accent';
      default: return 'badge-ghost';
    }
  };

  if (!initialNoteObj && !isNew) {
    return <div className="p-4 text-gray-500">No note selected.</div>;
  }

  return (
    <div className="flex flex-col h-[75vh] gap-4 bg-base-100 rounded-lg text-base-content">
      {/* --- Top Row Header --- */}
      <div className="flex flex-wrap items-start gap-4 justify-between px-4 pt-4">
        <div className="flex items-center gap-4">
          {noteOwner && (
            <div className="flex items-center gap-2" title={`Owned by ${noteOwner.name}`}>
              <CircleUser className="w-5 h-5 text-base-content/70" />
              <div>
                <div className="font-semibold text-sm">{noteOwner.name}</div>
                <div className={`badge badge-xs capitalize ${roleClass(noteOwner.role)}`}>
                  {noteOwner.role?.toLowerCase()}
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {canEdit && (
            <button
              className={`btn btn-sm ${isNew ? "btn-success" : "btn-primary"}`}
              onClick={handleSave}
              disabled={!isEdited || saving}
            >
              {saving ? <span className="loading loading-spinner loading-xs"></span> : isNew ? <Plus size={16} /> : <Save size={16} />}
              {saving ? "Saving..." : isNew ? "Create" : "Save"}
            </button>
          )}
          {!isNew && (
            <div className="flex gap-2 text-xs ml-2">
              <span className="badge badge-outline badge-info flex items-center gap-1" title={`Created: ${formatDate(createdAt)}`}><CalendarCheck size={14} /> {formatDate(createdAt).split(',')[0]}</span>
              <span className="badge badge-outline badge-warning flex items-center gap-1" title={`Updated: ${formatDate(updatedAt)}`}><History size={14} /> {formatDate(updatedAt).split(',')[0]}</span>
            </div>
          )}
        </div>
      </div>

      {/* --- Title Input --- */}
      <div className="px-4">
        <div className="flex items-center border border-base-300 rounded-lg">
          <FileText size={18} className="text-primary mx-3" aria-hidden="true" />
          <input
            type="text"
            className="input font-semibold w-full bg-transparent focus:outline-none focus:ring-0"
            placeholder="Note title"
            value={title}
            onChange={e => { setTitle(e.target.value); setIsEdited(true); }}
            disabled={!canEdit || saving}
            aria-label="Note title"
          />
        </div>
      </div>


      {/* --- Markdown Editor --- */}
      <div className="flex-1 px-4 pb-4 not-prose tailwind-preflight-revert">
        <MDEditor
          value={note}
          onChange={(val) => { setNote(val || ""); setIsEdited(true); }}
          height="100%"
          autoFocus={isNew}
          visibleDragbar={false}
          // Set to preview-only mode if the user cannot edit
          preview={canEdit ? 'live' : 'preview'}
          textareaProps={{
            placeholder: 'Write your note here...',
            disabled: !canEdit
          }}
        />
      </div>

      {/* --- Status Messages --- */}
      <div className="px-4 pb-4">
        {error && <div className="alert alert-error text-sm p-2"><span>{error}</span></div>}
        {success && <div className="alert alert-success text-sm p-2"><span>{success}</span></div>}
      </div>
    </div>
  );
};

export default NoteEditor;