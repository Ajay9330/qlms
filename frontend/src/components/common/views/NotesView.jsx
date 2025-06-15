// src/components/CourseTopicEditor/views/NotesView.js

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import NoteEditor from "../editor/NoteEditor";
import notesService from "../../../services/notesService";
import { selectUserId } from "../../../appstore/slices/authSlice";
import { Plus } from "lucide-react";

const NotesView = ({ topicId }) => {
  const userId = useSelector(selectUserId);
  const [notes, setNotes] = useState([]);
  const [showAddNote, setShowAddNote] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- Data Fetching ---
  const fetchNotes = () => {
    if (!userId || !topicId) {
      setNotes([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    notesService
      .getNotes({ userId, topicId })
      .then((res) => setNotes(res.notes || []))
      .catch((err) => {
        console.error("Failed to fetch notes:", err);
        setError("Could not load notes.");
      })
      .finally(() => setLoading(false));
  };

  // --- Effects ---
  useEffect(() => {
    setShowAddNote(false);
    fetchNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, topicId]);

  // --- Handlers ---
  const handleCreateNote = async (payload) => {
    await notesService.createNote({ ...payload, topicId, userId });
  };

  const handleSaveSuccess = () => {
    // Universal success handler for BOTH create and update
    setShowAddNote(false);
    fetchNotes(); // Refetch all notes
  };

  // --- Render Logic ---
  if (loading) return <div className="p-4 text-center">Loading Notes...</div>;
  if (error) return <div className="p-4 text-error text-center">{error}</div>;

  return (
    <div className="">
      {/* "Add New" Button and Form */}
      {!showAddNote && (
        <button
          className="btn btn-primary my-4"
          onClick={() => setShowAddNote(true)}
        >
          <Plus className="w-4 h-4 mr-2" /> Add New Note
        </button>
      )}
      {showAddNote && (
        <div className="mb-8 p-4 border border-dashed border-gray-400 rounded-lg bg-base-200">
          <h3 className="text-lg font-bold mb-2">Create a New Note</h3>
          <NoteEditor
            note={null}
            isNew
            onSave={handleCreateNote}
            onSaveSuccess={handleSaveSuccess}
            onCancel={() => setShowAddNote(false)}
          />

          <div className="my-4 flex items-center" aria-hidden="true">
            <div className="flex-grow border-t border-gray-300" />
            <span className="mx-2 text-gray-400">• • •</span>
            <div className="flex-grow border-t border-gray-300" />
          </div>
        </div>
      )}

      <div className="flex flex-col gap-0">
        {notes.map((noteObj, idx) => (
          <React.Fragment key={noteObj.id}>
            <div className="p-4 rounded-lg bg-base-100 shadow-sm">
              <NoteEditor note={noteObj} onSaveSuccess={handleSaveSuccess} />
            </div>
            {idx < notes.length - 1 && (
              <div className="my-4 flex items-center" aria-hidden="true">
                <div className="flex-grow border-t border-gray-300" />
                <span className="mx-2 text-gray-400">• • •</span>
                <div className="flex-grow border-t border-gray-300" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Empty State */}
      {notes.length === 0 && !showAddNote && (
        <div className="p-4 text-center text-gray-500">
          No notes for this topic yet.
        </div>
      )}
    </div>
  );
};

export default NotesView;
