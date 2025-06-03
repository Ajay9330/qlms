import React, { useState } from "react";
import feedbackDataRaw from "../data/dummyFeedbackData.json";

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
    console.log(`Updated reply for ${id}: ${replyInput.trim()}`);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-base-200 rounded-box shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-center text-primary">
        📋 All Student Feedback
      </h2>

      {feedbackData.length === 0 ? (
        <div className="alert alert-info shadow-lg">
          <span>No feedback available yet.</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {feedbackData.map((item) => (
            <div
              key={item.id}
              className="card bg-base-100 shadow-md border border-base-300"
            >
              <div className="card-body">
                <h3 className="card-title text-secondary">Anonymous</h3>
                <p className="text-base-content mb-2">{item.feedback}</p>

                <div className="text-sm text-gray-500">
                  <p>📅 Feedback Date: {item.feedback_date}</p>
                  <p>📌 Topic: {item.topic}</p>
                </div>

                <div className="mt-2">
                  <div className="rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <input
                        key={star}
                        type="radio"
                        name={`rating-${item.id}`}
                        className="mask mask-star-2 bg-orange-400"
                        disabled
                        checked={item.rating === star}
                        readOnly
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Rating: {item.rating}/5
                  </p>
                </div>

                <div className="mt-3">
                  {editingId === item.id ? (
                    <div>
                      <textarea
                        className="textarea textarea-bordered w-full mb-2"
                        value={replyInput}
                        onChange={(e) => setReplyInput(e.target.value)}
                        placeholder="Write a reply..."
                      ></textarea>
                      <div className="flex gap-2">
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => handleReplySubmit(item.id)}
                        >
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
                      <p className="text-green-700">
                        <strong>Reply:</strong> {item.reply}
                      </p>
                      <p className="text-xs text-gray-400 mb-2">
                        🗓️ Replied on: {item.reply_date}
                      </p>
                      <button
                        className="btn btn-sm btn-outline btn-primary"
                        onClick={() => {
                          setEditingId(item.id);
                          setReplyInput(item.reply);
                        }}
                      >
                        ✏️ Edit Reply
                      </button>
                    </div>
                  ) : (
                    <div>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => setEditingId(item.id)}
                      >
                        ➕ Add Reply
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedbackList;
