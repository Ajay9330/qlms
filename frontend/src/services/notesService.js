// src/services/notesService.js
import apiClient from "./apiClient"; // Your configured Axios instance

const notesService = {
  // Create a new note
  createNote: async (payload) => {
    // payload: { note, title, topicId, userId }
    const response = await apiClient.post("/note/create", payload);
    return response.data;
  },

  // Update an existing note
  updateNote: async (payload) => {
    // payload: { id, note, title, topicId, userId }
    const response = await apiClient.put("/note/update", payload);
    return response.data;
  },

  // Get a single note by its id
  getNoteById: async (id) => {
    const response = await apiClient.get(`/note/${id}`);
    return response.data;
  },

  // Get all notes for a specific topic
  getNotesByTopicId: async (topicId) => {
    const response = await apiClient.get(`/note/all/${topicId}`);
    return response.data;
  },

  // Get all notes with optional filters (userId, topicId)
  getNotes: async (filters = {}) => {
    // filters: { userId, topicId }
    const params = {};
    if (filters.userId) params.userId = filters.userId;
    if (filters.topicId) params.topicId = filters.topicId;
    const response = await apiClient.get("/note/all", { params });
    return response.data;
  },

  // Get the note for a user and topic (should only be one)
  getNoteByUserAndTopic: async (userId, topicId) => {
    const response = await apiClient.get("/note/all", {
      params: { userId, topicId },
    });
    // Your backend returns a list, so pick the first one if exists
    if (response.data && Array.isArray(response.data.notes) && response.data.notes.length > 0) {
      return response.data.notes[0];
    }
    return null;
  },
};

export default notesService;
