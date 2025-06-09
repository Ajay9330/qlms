import React, { useState, useEffect } from "react";
import MDEditor from "@uiw/react-md-editor";
import { useSelector } from "react-redux";
import FeedbackList from "../FeedbackList";
import CodeEditor from "./editor/CodeEditor";
import { selectUserId } from "../../appstore/slices/authSlice";

import { Code, FileText, MessageSquare } from "lucide-react";

const dummyCourses = [
  { id: "course1", name: "React Basics" },
  { id: "course2", name: "Advanced JavaScript" },
];

const dummyTopics = {
  course1: [
    { id: "topic1", name: "Introduction" },
    { id: "topic2", name: "Hooks" },
  ],
  course2: [
    { id: "topic3", name: "Closures" },
    { id: "topic4", name: "Async/Await" },
  ],
};

const CourseTopicEditor = () => {
  const [courses, setCourses] = useState(dummyCourses);
  const [topics, setTopics] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [activeTab, setActiveTab] = useState("code");
  const [code, setCode] = useState("// Start coding...");
  const [notes, setNotes] = useState("# Write your notes here...");

  const initialTitle = `${
    selectedCourse
      ? courses.find((c) => c.id === selectedCourse)?.name || ""
      : ""
  }${
    selectedTopic
      ? " - " + (topics.find((t) => t.id === selectedTopic)?.name || "")
      : ""
  }`;
  const userId = useSelector(selectUserId);

  useEffect(() => {
    if (selectedCourse) {
      setTopics(dummyTopics[selectedCourse] || []);
      setSelectedTopic("");
    } else {
      setTopics([]);
      setSelectedTopic("");
    }
  }, [selectedCourse]);

  return (
    <div className="text-primary flex flex-col h-[95%] mx-auto p-2 bg-base-100 rounded-lg shadow-lg  ">
      <div className="flex flex-col sm:flex-row gap-4 mb-6 ">
        <select
          className="select select-bordered select-primary w-full sm:w-1/2"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
        >
          <option value="" disabled>
            Select Course
          </option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.name}
            </option>
          ))}
        </select>

        <select
          className=" select select-bordered select-secondary w-full sm:w-1/2"
          value={selectedTopic}
          onChange={(e) => setSelectedTopic(e.target.value)}
          disabled={!selectedCourse}
        >
          <option value="" disabled>
            {selectedCourse ? "Select Topic" : "Select Course First"}
          </option>
          {topics.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center justify-between mb-4 px-2">
        <ul className="menu menu-horizontal bg-base-200 rounded-box shadow-md ">
          <li>
            <a
              className={`flex items-center gap-2 ${
                activeTab === "code"
                  ? "menu-active  text-primary-content":""
              }`}
              onClick={() => setActiveTab("code")}
              role="tab"
              aria-selected={activeTab === "code"}
            >
              <Code className="w-5 h-5" />
              Code Editor
            </a>
          </li>
          <li>
            <a
              className={`flex items-center gap-2 ${
                activeTab === "notes"
                  ? "menu-active"
                  : ""
              }`}
              onClick={() => setActiveTab("notes")}
              role="tab"
              aria-selected={activeTab === "notes"}
            >
              <FileText className="w-5 h-5" />
              Notes
            </a>
          </li>
          <li>
            <a
              className={`flex items-center gap-2 ${
                activeTab === "feedback"
                  ? "menu-active "
                  : ""
              }`}
              onClick={() => setActiveTab("feedback")}
              role="tab"
              aria-selected={activeTab === "feedback"}
            >
              <MessageSquare className="w-5 h-5" />
              Feedback
            </a>
          </li>
        </ul>
        <h1 className="text-xl font-semibold text-right  max-w-[28%] truncate ml-4">
          {initialTitle || "Select course and topic"}
        </h1>
      </div>

      <div className=" overflow-auto flex-1">
        {activeTab === "code" && (
          <CodeEditor
            initialLanguage="javascript"
            initialCode={code}
            onSaveSuccess={() => alert("Code saved!")}
          />
        )}

        {activeTab === "notes" && (
          <div className="border rounded-md p-2 h-full bg-base-100">
            <MDEditor className="!h-full" value={notes} onChange={setNotes}  />
          </div>
        )}

        {activeTab === "feedback" && (
          <div className="h-full">
            <FeedbackList courseId={selectedCourse} topicId={selectedTopic} />
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseTopicEditor;
