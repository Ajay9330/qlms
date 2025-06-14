// src/appstore/slices/popupSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isOpen: false,
  courseId: null,
  topicId: null,
  tab: null, // e.g. "notes", "code", "view"
};

const popupSlice = createSlice({
  name: "popup",
  initialState,
  reducers: {
    openPopup: (state, action) => {
      state.isOpen = true;
      state.courseId = action.payload?.courseId ?? null;
      state.topicId = action.payload?.topicId ?? null;
      state.tab = action.payload?.tab ?? null;
      console.log(action.payload)
    },
    closePopup: (state) => {
      state.isOpen = false;
      state.courseId = null;
      state.topicId = null;
      state.tab = null;
    },
    setCourseId: (state, action) => {
      state.courseId = action.payload;
    },
    setTopicId: (state, action) => {
      state.topicId = action.payload;
    },
    setTab: (state, action) => {
      state.tab = action.payload;
    },
  },
});

export const {
  openPopup,
  closePopup,
  setCourseId,
  setTopicId,
  setTab,
} = popupSlice.actions;

export const selectPopupOpen = (state) => state.popup.isOpen;
export const selectPopupCourseId = (state) => state.popup.courseId;
export const selectPopupTopicId = (state) => state.popup.topicId;
export const selectPopupTab = (state) => state.popup.tab;

export default popupSlice.reducer;
