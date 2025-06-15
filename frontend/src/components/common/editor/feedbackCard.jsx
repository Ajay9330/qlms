import React, { useState, useEffect } from "react";
import {
  CalendarDays,
  Tag,
  Reply,
  Edit,
  PlusCircle,
  UserCircle2,
  Star,
  StickyNote,
  Send,
  MessageCircle,
  GraduationCap,
  BookOpen,
} from "lucide-react";

// Utility for formatting date
function formatDate(dateStr) {
  if (!dateStr) return "N/A";
  const date = new Date(dateStr);
  if (isNaN(date)) return "N/A";
  return date.toLocaleDateString();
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

  useEffect(() => {
    setReplyInput(feedbackObj.reply || "");
  }, [isEditing, feedbackObj.reply]);

  const label = ratingLabels[feedbackObj.rating] || ratingLabels[3];

  // Defensive topic/course/teacher extraction
  const topic = feedbackObj.topic?.name || "";
  const course = feedbackObj.topic?.course?.title || "";
  const teacher = feedbackObj.topic?.course?.teacher?.name || "";
  const student = feedbackObj.user?.name || "Anonymous";
  const studentEmail = feedbackObj.user?.email || "";
  const studentImg = feedbackObj.user?.imageURL || "";
  const userRole = feedbackObj.user?.role || "";

  // Hide student info if user is a student
  const showStudentInfo = userRole !== "STUDENT";

  const handleSave = () => {
    if (onSaveReply && replyInput.trim() !== "") {
      onSaveReply(replyInput);
    }
  };

  return (
    <div className="card bg-base-100 shadow-xl border border-base-300 rounded-2xl flex flex-col h-full transition-shadow duration-300 hover:shadow-2xl">
      {/* Header */}
      {showStudentInfo && (
        <div className="flex items-center gap-4 px-6 pt-5 pb-3 border-b border-gray-100">
          {studentImg ? (
            <img
              src={studentImg}
              alt={student}
              className="w-12 h-12 rounded-full object-cover border"
            />
          ) : (
            <UserCircle2 className="w-12 h-12 text-primary/70" />
          )}
          <div className="flex flex-col flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-base-content truncate">{student}</h3>
              <span className="ml-2 flex items-center gap-1 text-xs text-base-content/70">
                <MessageCircle className="w-4 h-4" />
                {studentEmail}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Body */}
      <div className="flex-1 flex flex-col px-6 py-4">
        <div className="flex items-start gap-2 mb-3">
          <StickyNote className="w-5 h-5 text-primary mt-0.5" />
          <span className="text-base font-medium text-base-content break-words">
            {feedbackObj.feedback}
          </span>
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-base-content/70 mb-3">
          <span className="flex items-center gap-1">
            <CalendarDays size={16} />
            <span>{formatDate(feedbackObj.createdAt)}</span>
          </span>
          {topic && (
            <span className="flex items-center gap-1">
              <Tag size={16} />
              <span>{topic}</span>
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
        <div className="flex items-center gap-2 mt-auto">
          <Star className="w-4 h-4 text-yellow-400" />
          <span
            className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${label.color}`}
          >
            Rating: {feedbackObj.rating} – {label.text}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-dashed border-gray-200 mx-6"></div>

      {/* Reply Section */}
      <div className="px-6 py-4">
        {isEditing ? (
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
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Reply className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-green-700">Reply</span>
            </div>
            <pre className="text-green-700 mb-1 whitespace-pre-wrap">{feedbackObj.reply}</pre>
            {feedbackObj.repliedAt && (
              <p className="text-xs text-base-content/70 flex items-center gap-1 mb-2">
                <CalendarDays size={14} />
                Replied on: {formatDate(feedbackObj.repliedAt)}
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
          <button
            className="btn btn-sm btn-primary flex items-center gap-1"
            onClick={onEdit}
          >
            <PlusCircle size={16} />
            Add Reply
          </button>
        )}
      </div>
    </div>
  );
};

export default FeedbackCard;
