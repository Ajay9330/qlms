import React, { useState } from "react";
import {
  CalendarDays,
  Tag,
  Reply,
  Edit,
  PlusCircle,
} from "lucide-react";

const ratingLabels = {
  1: { text: "Little Good", color: "bg-red-100 text-red-700" },
  2: { text: "Somewhat Good", color: "bg-orange-100 text-orange-700" },
  3: { text: "Good", color: "bg-yellow-100 text-yellow-800" },
  4: { text: "Very Good", color: "bg-green-100 text-green-700" },
  5: { text: "Excellent", color: "bg-blue-100 text-blue-700" },
};

const FeedbackCard = ({
  feedbackObj,
  onSaveReply,
}) => {
  const [editing, setEditing] = useState(false);
  const [replyInput, setReplyInput] = useState(feedbackObj.reply || "");

  const label = ratingLabels[feedbackObj.rating] || ratingLabels[3];

  // Support topic, topic_id, topicId, topic_name, topic object
  const topic =
    feedbackObj.topic?.name ||
    feedbackObj.topic_name ||
    feedbackObj.topic ||
    feedbackObj.topic_id ||
    feedbackObj.topicId ||
    "";

  const handleSave = () => {
    if (onSaveReply) onSaveReply(replyInput);
    setEditing(false);
  };

  return (
    <div className="card bg-base-100 shadow-md border border-base-300 rounded-2xl hover:shadow-xl hover:shadow-primary/40 transition-shadow duration-300 p-4 flex flex-col justify-between">
      <div className="card-body">
        <h3 className="card-title text-secondary">Anonymous</h3>
        <p className="text-base-content mb-3 leading-relaxed">{feedbackObj.feedback}</p>

        <div className="text-sm text-gray-500 space-y-1 mb-2">
          {feedbackObj.feedback_date && (
            <p className="flex items-center gap-1">
              <CalendarDays size={16} />
              <span>Feedback Date: {feedbackObj.feedback_date}</span>
            </p>
          )}
          {topic && (
            <p className="flex items-center gap-1">
              <Tag size={16} />
              <span>Topic: {topic}</span>
            </p>
          )}
        </div>

        <div className="mt-2">
          <span
            className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${label.color}`}
          >
            Rating: {feedbackObj.rating} – {label.text}
          </span>
        </div>

        <div className="mt-4">
          {editing ? (
            <div>
              <textarea
                className="textarea textarea-bordered w-full mb-3"
                value={replyInput}
                onChange={(e) => setReplyInput(e.target.value)}
                placeholder="Write a reply..."
              ></textarea>
              <div className="flex gap-2">
                <button
                  className="btn btn-sm btn-success flex items-center gap-1"
                  onClick={handleSave}
                >
                  <Reply size={16} />
                  Save Reply
                </button>
                <button
                  className="btn btn-sm btn-outline"
                  onClick={() => {
                    setEditing(false);
                    setReplyInput(feedbackObj.reply || "");
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : feedbackObj.reply ? (
            <div>
              <p className="text-green-700 mt-2">
                <strong>Reply:</strong> {feedbackObj.reply}
              </p>
              {feedbackObj.reply_date && (
                <p className="text-xs text-gray-400 mb-2 flex items-center gap-1">
                  <CalendarDays size={14} />
                  Replied on: {feedbackObj.reply_date}
                </p>
              )}
              <button
                className="btn btn-sm btn-outline btn-primary flex items-center gap-1"
                onClick={() => setEditing(true)}
              >
                <Edit size={16} />
                Edit Reply
              </button>
            </div>
          ) : (
            <button
              className="btn btn-sm btn-primary flex items-center gap-1 mt-2"
              onClick={() => setEditing(true)}
            >
              <PlusCircle size={16} />
              Add Reply
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;
