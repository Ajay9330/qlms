import React, { useState, useEffect } from "react";
import {
  CalendarDays, Tag, Reply, Edit, PlusCircle,
  Star, StickyNote, Send, GraduationCap, BookOpen,
} from "lucide-react";
import { useSelector } from "react-redux";
import { selectUserRole } from "../../../appstore/slices/authSlice";

// Utility for formatting date and time
function formatDateTime(dateStr) {
  if (!dateStr) return "N/A";
  const date = new Date(dateStr);
  if (isNaN(date)) return "N/A";
  return date.toLocaleString(); // <-- shows both date and time
}

const ratingLabels = {
  1: { text: "Little Good", color: "bg-red-100 text-red-700" },
  2: { text: "Somewhat Good", color: "bg-orange-100 text-orange-700" },
  3: { text: "Good", color: "bg-yellow-100 text-yellow-800" },
  4: { text: "Very Good", color: "bg-green-100 text-green-700" },
  5: { text: "Excellent", color: "bg-blue-100 text-blue-700" },
};

const FeedbackCard = ({
  feedbackObj,
  isEditing,
  onEdit,
  onCancel,
  onSaveReply,
}) => {
  const [replyInput, setReplyInput] = useState(feedbackObj.reply || "");
  const userRole = useSelector(selectUserRole);

  useEffect(() => {
    setReplyInput(feedbackObj.reply || "");
  }, [isEditing, feedbackObj.reply]);

  const label = ratingLabels[feedbackObj.rating] || ratingLabels[3];

  // Info extraction
  const topic = feedbackObj.topic?.name || "";
  const course = feedbackObj.topic?.course?.title || "";
  const teacher = feedbackObj.topic?.course?.teacher?.name || "";

  const handleSave = () => {
    if (onSaveReply && replyInput.trim() !== "") {
      onSaveReply(replyInput);
    }
  };

  return (
    <div className="card bg-base-100 shadow-xl border border-base-300 rounded-2xl flex flex-col h-full transition-shadow duration-300 hover:shadow-2xl max-w-xl mx-auto">
      {/* 1. Basic Info */}
      <div className="flex flex-wrap gap-4 text-xs text-base-content/70 border-b border-dashed border-base-300 px-6 pt-6 pb-3">
        <span className="flex items-center gap-1">
          <CalendarDays size={16} />
          {formatDateTime(feedbackObj.createdAt)}
        </span>
        {topic && (
          <span className="flex items-center gap-1">
            <Tag size={16} />
            {topic}
          </span>
        )}
        {course && (
          <span className="flex items-center gap-1">
            <BookOpen size={15} />
            {course}
          </span>
        )}
        {teacher && (
          <span className="flex items-center gap-1">
            <GraduationCap size={15} />
            {teacher}
          </span>
        )}
      </div>

      {/* 2. Rating */}
      <div className="flex items-center gap-2 px-6 pt-4 pb-2">
        <Star className="w-5 h-5 text-yellow-400" />
        <span
          className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${label.color}`}
        >
          Rating: {feedbackObj.rating} – {label.text}
        </span>
      </div>

      {/* 3. Feedback */}
      <div className="flex items-start gap-2 px-6 pb-3">
        <div className="flex-1 max-h-24 overflow-y-auto bg-base-200 rounded p-2 text-base font-medium text-base-content break-words break-all whitespace-pre-wrap">
          {feedbackObj.feedback}
        </div>
      </div>

      {/* 4. Reply */}
      <div className="px-6 pb-4">
        {userRole === "teacher" ? (
          isEditing ? (
            // Teacher is editing reply
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Reply className="w-5 h-5 text-primary" />
                <span className="font-semibold text-primary">Your Reply</span>
              </div>
              <textarea
                className="textarea textarea-bordered w-full mb-3"
                value={replyInput}
                onChange={(e) => setReplyInput(e.target.value)}
                placeholder="Write a reply..."
                rows={3}
              ></textarea>
              <div className="flex gap-2">
                <button
                  className="btn btn-sm btn-success flex items-center gap-1"
                  onClick={handleSave}
                >
                  <Send size={16} />
                  Save Reply
                </button>
                <button
                  className="btn btn-sm btn-outline"
                  onClick={onCancel}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : feedbackObj.reply && feedbackObj.reply.trim() !== "" ? (
            // Teacher sees reply and can edit
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Reply className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-700">Reply</span>
              </div>
              <pre className="overflow-auto max-h-20 bg-base-200 border text-green-700 mb-1 whitespace-pre-wrap break-words break-all rounded p-2">{feedbackObj.reply}</pre>
              {feedbackObj.repliedAt && (
                <p className="text-xs text-base-content/70 flex items-center gap-1 mb-2">
                  <CalendarDays size={14} />
                  Replied on: {formatDateTime(feedbackObj.repliedAt)}
                </p>
              )}
              <button
                className="btn btn-sm btn-outline btn-primary flex items-center gap-1"
                onClick={onEdit}
              >
                <Edit size={16} />
                Edit Reply
              </button>
            </div>
          ) : (
            // Teacher can add reply
            <button
              className="btn btn-sm btn-primary flex items-center gap-1"
              onClick={onEdit}
            >
              <PlusCircle size={16} />
              Add Reply
            </button>
          )
        ) : (
          // Student: only show reply if it exists, no buttons
          feedbackObj.reply && (
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Reply className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-700">Reply</span>
              </div>
              <pre className="overflow-auto max-h-20 bg-base-200 border text-green-700 mb-1 whitespace-pre-wrap break-words break-all rounded p-2">{feedbackObj.reply}</pre>
              {feedbackObj.repliedAt && (
                <p className="text-xs text-base-content/70 flex items-center gap-1 mb-2">
                  <CalendarDays size={14} />
                  Replied on: {formatDateTime(feedbackObj.repliedAt)}
                </p>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default FeedbackCard;
