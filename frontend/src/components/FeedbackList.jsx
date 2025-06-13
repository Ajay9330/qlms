import React, { useState } from "react";
import feedbackDataRaw from "../data/dummyFeedbackData.json";
import {
  MessageSquare,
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

const FeedbackList = () => {
  const [feedbackData, setFeedbackData] = useState(feedbackDataRaw);
  const [editingId, setEditingId] = useState(null);
  const [replyInput, setReplyInput] = useState("");

  const handleReplySubmit = (id) => {
    const updatedData = feedbackData.map((item) =>
      item.id === id
        ? {
            ...item,
            reply: replyInput.trim(),
            reply_date: new Date().toISOString().split("T")[0],
          }
        : item
    );
    setFeedbackData(updatedData);
    setEditingId(null);
    setReplyInput("");
  };

  return (
    <div className="mx-auto max-w-7xl p-6 bg-base-200 rounded-box shadow-xl">
      <h2 className="text-4xl font-semibold mb-8 text-center text-primary flex items-center justify-center gap-3">
        <MessageSquare size={30} />
        All Student Feedback
      </h2>

      {feedbackData.length === 0 ? (
        <div className="alert alert-info shadow-lg">
          <span>No feedback available yet.</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {feedbackData.map((item) => {
            const label = ratingLabels[item.rating];

            return (
              <div
                key={item.id}
                className="card bg-base-100 shadow-md border border-base-300 rounded-2xl hover:shadow-xl hover:shadow-primary/40 transition-shadow duration-300 p-4 flex flex-col justify-between"
              >
                <div className="card-body">
                  <h3 className="card-title text-secondary">Anonymous</h3>
                  <p className="text-base-content mb-3 leading-relaxed">
                    {item.feedback}
                  </p>

                  <div className="text-sm text-gray-500 space-y-1 mb-2">
                    <p className="flex items-center gap-1">
                      <CalendarDays size={16} />
                      <span>Feedback Date: {item.feedback_date}</span>
                    </p>
                    <p className="flex items-center gap-1">
                      <Tag size={16} />
                      <span>Topic: {item.topic}</span>
                    </p>
                  </div>

                  <div className="mt-2">
                    <span
                      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${label.color}`}
                    >
                      Rating: {item.rating} – {label.text}
                    </span>
                  </div>

                  <div className="mt-4">
                    {editingId === item.id ? (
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
                            onClick={() => handleReplySubmit(item.id)}
                          >
                            <Reply size={16} />
                            Save Reply
                          </button>
                          <button
                            className="btn btn-sm btn-outline"
                            onClick={() => {
                              setEditingId(null);
                              setReplyInput("");
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : item.reply ? (
                      <div>
                        <p className="text-green-700 mt-2">
                          <strong>Reply:</strong> {item.reply}
                        </p>
                        <p className="text-xs text-gray-400 mb-2 flex items-center gap-1">
                          <CalendarDays size={14} />
                          Replied on: {item.reply_date}
                        </p>
                        <button
                          className="btn btn-sm btn-outline btn-primary flex items-center gap-1"
                          onClick={() => {
                            setEditingId(item.id);
                            setReplyInput(item.reply);
                          }}
                        >
                          <Edit size={16} />
                          Edit Reply
                        </button>
                      </div>
                    ) : (
                      <button
                        className="btn btn-sm btn-primary flex items-center gap-1 mt-2"
                        onClick={() => setEditingId(item.id)}
                      >
                        <PlusCircle size={16} />
                        Add Reply
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FeedbackList;
