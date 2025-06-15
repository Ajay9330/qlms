import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectPopupCourseId,
  selectPopupTopicId,
  selectPopupTab,
  setCourseId,
  setTopicId,
  setTab,
} from "../../appstore/slices/popupSlice";
import courseService from "../../services/courseService";
import topicService from "../../services/topicService";
import { Code, FileText, MessageSquare } from "lucide-react";

import CodeView from "./views/CodeView";
import NotesView from "./views/NotesView";
import FeedbackView from "./views/FeedbackView";

const CourseTopicEditor = () => {
  const dispatch = useDispatch();

  const courseId = useSelector(selectPopupCourseId);
  const topicId = useSelector(selectPopupTopicId);
  const activeTab = useSelector(selectPopupTab);

  const [courses, setCourses] = useState([]);
  const [topics, setTopics] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [loadingTopics, setLoadingTopics] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const initializeFromTopic = async () => {
      if (topicId && !courseId) {
        try {
          const topicDetails = await topicService.getTopicById(topicId);
          if (topicDetails && topicDetails.courseId) {
            dispatch(setCourseId(topicDetails.courseId));
          } else {
            dispatch(setTopicId(""));
          }
        } catch (error) {
          console.error("Failed to initialize from topic:", error);
          dispatch(setTopicId(""));
        }
      } else {
        setIsInitializing(false);
      }
    };
    initializeFromTopic();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setLoadingCourses(true);
    courseService.getAllCourses()
      .then((data) => setCourses(data || []))
      .catch(() => setCourses([]))
      .finally(() => setLoadingCourses(false));
  }, []);

  useEffect(() => {
    if (!courseId) {
      setTopics([]);
      return;
    }

    setLoadingTopics(true);
    topicService.getTopicsByCourseId(courseId)
      .then((data) => {
        const loadedTopics = Array.isArray(data) ? data : data.topics || [];
        setTopics(loadedTopics);
      })
      .catch(() => setTopics([]))
      .finally(() => {
        setLoadingTopics(false);
        setIsInitializing(false);
      });
  }, [courseId, dispatch]);

  const handleCourseChange = (e) => {
    const newCourseId = e.target.value;
    dispatch(setCourseId(newCourseId));
    dispatch(setTopicId(""));
  };

  const handleTopicChange = (e) => {
    dispatch(setTopicId(e.target.value));
  };

  const handleTabChange = (tab) => {
    dispatch(setTab(tab));
  };

  const title = `${
    courseId ? courses.find((c) => c.id === courseId)?.title || "" : ""
  }${
    topicId ? " - " + (topics.find((t) => t.id === topicId)?.name || "") : ""
  }`;

  if (isInitializing && topicId) {
    return (
      <div className="flex items-center justify-center h-full text-lg text-gray-500">
        Loading topic details...
      </div>
    );
  }

  return (
    <div className="text-base-content flex flex-col h-[95%] mx-auto p-4 bg-base-100 rounded-lg shadow-lg">
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <select
          className="select select-bordered select-primary w-full sm:w-1/2"
          value={courseId || ""}
          onChange={handleCourseChange}
          disabled={loadingCourses}
        >
          <option value="" disabled>{loadingCourses ? "Loading..." : "Select Course"}</option>
          {courses.map((course) => <option key={course.id} value={course.id}>{course.title || course.name}</option>)}
        </select>
        <select
          className="select select-bordered select-secondary w-full sm:w-1/2"
          value={topicId || ""}
          onChange={handleTopicChange}
          disabled={!courseId || loadingTopics}
        >
          <option value="" disabled>
            {courseId ? (loadingTopics ? "Loading..." : "Select Topic") : "Select a Course First"}
          </option>
          {topics.map((topic) => <option key={topic.id} value={topic.id}>{topic?.name}</option>)}
        </select>
      </div>

      <div className="flex items-center justify-between mb-4 px-2">
        <ul className="menu menu-horizontal bg-base-200 rounded-box shadow-md">
          <li>
            <button className={`flex items-center gap-2 ${activeTab === "code" ? "menu-active text-primary-content" : ""}`} onClick={() => handleTabChange("code")}>
              <Code className="w-5 h-5" /> Code
            </button>
          </li>
          <li>
            <button className={`flex items-center gap-2 ${activeTab === "note" ? "menu-active text-primary-content" : ""}`} onClick={() => handleTabChange("note")}>
              <FileText className="w-5 h-5" /> Notes
            </button>
          </li>
          <li>
            <button className={`flex items-center gap-2 ${activeTab === "feedback" ? "menu-active text-primary-content" : ""}`} onClick={() => handleTabChange("feedback")}>
              <MessageSquare className="w-5 h-5" /> Feedback
            </button>
          </li>
        </ul>
        <h1 className="text-xl font-semibold text-right max-w-[40%] truncate ml-4" title={title}>
          {title || "Select Course & Topic"}
        </h1>
      </div>

      <div className="overflow-auto flex-1 p-2 border-t border-base-300">
        {!topicId ? (
          <div className="flex items-center justify-center h-full text-center text-gray-500">
            <div>
              <p className="text-lg font-semibold">No Topic Selected</p>
              <p className="mt-2">Please select a course and a topic to view its content.</p>
            </div>
          </div>
        ) : (
          <>
            {activeTab === "code" && <CodeView topicId={topicId} />}
            {activeTab === "note" && <NotesView topicId={topicId} />}
            {activeTab === "feedback" && <FeedbackView courseId={courseId} topicId={topicId} />}
          </>
        )}
      </div>
    </div>
  );
};

export default CourseTopicEditor;