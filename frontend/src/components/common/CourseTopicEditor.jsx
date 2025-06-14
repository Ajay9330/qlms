// src/components/CourseTopicEditor/CourseTopicEditor.js

import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectPopupCourseId,
  selectPopupTopicId,
  setCourseId,
  setTopicId,
  setTab,
  selectPopupTab,
} from "../../appstore/slices/popupSlice";
import courseService from "../../services/courseService";
import topicService from "../../services/topicService";
import { Code, FileText, MessageSquare } from "lucide-react";

// Import the new view components
import CodeView from "./views/CodeView";
import NotesView from "./views/NotesView";
import FeedbackView from "./views/FeedbackView";

const CourseTopicEditor = () => {
  const dispatch = useDispatch();

  // Redux state
  const popupCourseId = useSelector(selectPopupCourseId);
  const popupTopicId = useSelector(selectPopupTopicId);
  const activeTab = useSelector(selectPopupTab);

  // State for selectors only
  const [courses, setCourses] = useState([]);
  const [topics, setTopics] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(popupCourseId || "");
  const [selectedTopic, setSelectedTopic] = useState(popupTopicId || "");
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [loadingTopics, setLoadingTopics] = useState(false);

  // Fetch courses on mount
  useEffect(() => {
    setLoadingCourses(true);
    courseService.getAllCourses()
      .then((data) => setCourses(data))
      .catch(() => setCourses([]))
      .finally(() => setLoadingCourses(false));
  }, []);

  // Fetch topics when course changes
  useEffect(() => {
    if (selectedCourse) {
      setLoadingTopics(true);
      topicService.getTopicsByCourseId(selectedCourse)
        .then((data) => setTopics(Array.isArray(data) ? data : data.topics || []))
        .catch(() => setTopics([]))
        .finally(() => setLoadingTopics(false));
      setSelectedTopic(""); // Reset topic when course changes
      dispatch(setTopicId(""));
    } else {
      setTopics([]);
      setSelectedTopic("");
      dispatch(setTopicId(""));
    }
    dispatch(setCourseId(selectedCourse || ""));
  }, [selectedCourse, dispatch]);

  // Sync state with Redux
  useEffect(() => {
    dispatch(setTopicId(selectedTopic || ""));
  }, [selectedTopic, dispatch]);

  useEffect(() => {
    dispatch(setTab(activeTab));
  }, [activeTab, dispatch]);

  const initialTitle = `${
    selectedCourse ? courses.find((c) => c.id === selectedCourse)?.name || "" : ""
  }${
    selectedTopic ? " - " + (topics.find((t) => t.id === selectedTopic)?.name || "") : ""
  }`;

  return (
    <div className="text-primary flex flex-col h-[95%] mx-auto p-2 bg-base-100 rounded-lg shadow-lg">
      {/* --- Selectors and Tabs (Layout) --- */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <select
          className="select select-bordered select-primary w-full sm:w-1/2"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          disabled={loadingCourses}
        >
          <option value="" disabled>{loadingCourses ? "Loading..." : "Select Course"}</option>
          {courses.map((course) => <option key={course.id} value={course.id}>{course.title || course.name}</option>)}
        </select>
        <select
          className="select select-bordered select-secondary w-full sm:w-1/2"
          value={selectedTopic}
          onChange={(e) => setSelectedTopic(e.target.value)}
          disabled={!selectedCourse || loadingTopics}
        >
          <option value="" disabled>{selectedCourse ? (loadingTopics ? "Loading..." : "Select Topic") : "Select a Course First"}</option>
          {topics.map((topic) => <option key={topic.id} value={topic.id}>{topic?.name}</option>)}
        </select>
      </div>
      <div className="flex items-center justify-between mb-4 px-2">
        <ul className="menu menu-horizontal bg-base-200 rounded-box shadow-md">
          <li><a className={`flex items-center gap-2 ${activeTab === "code" ? "menu-active text-primary-content" : ""}`} onClick={() => dispatch(setTab("code"))}><Code className="w-5 h-5" /> Code</a></li>
          <li><a className={`flex items-center gap-2 ${activeTab === "note" ? "menu-active" : ""}`} onClick={() => dispatch(setTab("note"))}><FileText className="w-5 h-5" /> Notes</a></li>
          <li><a className={`flex items-center gap-2 ${activeTab === "feedback" ? "menu-active" : ""}`} onClick={() => dispatch(setTab("feedback"))}><MessageSquare className="w-5 h-5" /> Feedback</a></li>
        </ul>
        <h1 className="text-xl font-semibold text-right max-w-[28%] truncate ml-4">{initialTitle || "Select Course & Topic"}</h1>
      </div>

      {/* --- Dynamic Content Area --- */}
      <div className="overflow-auto flex-1 p-2">
        {!selectedTopic ? (
          <div className="text-center text-gray-500 pt-10">
            Please select a topic to view its content.
          </div>
        ) : (
          <>
            {activeTab === "code" && <CodeView topicId={selectedTopic} />}
            {activeTab === "note" && <NotesView topicId={selectedTopic} />}
            {activeTab === "feedback" && <FeedbackView courseId={selectedCourse} topicId={selectedTopic} />}
          </>
        )}
      </div>
    </div>
  );
};

export default CourseTopicEditor;