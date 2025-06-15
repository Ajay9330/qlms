import React, { useState, useEffect } from "react";
import feedbackService from "../services/feedbackService";
import { MessageSquare, AlertCircle } from "lucide-react";
import FeedbackCard from "./common/editor/feedbackCard";

// Utility for formatting date
function formatDate(dateStr) {
  if (!dateStr) return "N/A";
  const date = new Date(dateStr);
  if (isNaN(date)) return "N/A";
  return date.toLocaleDateString();
}

const FeedbackList = () => {
  const [feedbackData, setFeedbackData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch all feedbacks for the current user (teacher)
  const fetchFeedbacks = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await feedbackService.getFeedbacksForCurrentUser();
      setFeedbackData(res.feedbacks || []);
    } catch (err) {
      setFeedbackData([]);
      setError("Failed to load feedback. Please try again.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  // Save reply handler
  const handleSaveReply = async (feedbackId, replyText) => {
    try {
      await feedbackService.replyToFeedback(feedbackId, { reply: replyText });
      setEditingId(null);
      fetchFeedbacks();
    } catch (err) {
      setError("Failed to submit reply. Please try again.");
    }
  };

  // Handlers for edit/cancel
  const handleEdit = (id) => setEditingId(id);
  const handleCancel = () => setEditingId(null);

  // Early return for loading
  if (loading) {
    return (
      <div className="mx-auto min-h-[50vh]  p-6 rounded-box flex  items-center justify-center">
        <span className="loading loading-dots loading-xl"></span>
      </div>
    );
  }

  // Early return for error
  if (error) {
    return (
      <div className="mx-auto p-6 rounded-box flex flex-col items-center">
        <h2 className="text-4xl font-semibold mb-8 text-center text-primary flex items-center justify-center gap-3">
          <MessageSquare size={30} />
          All Student Feedback
        </h2>
        <div className="alert alert-error shadow-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  // Early return for empty state
  if (feedbackData.length === 0) {
    return (
      <div className="mx-auto p-6 rounded-box flex flex-col items-center">
        <h2 className="text-4xl font-semibold mb-8 text-center text-primary flex items-center justify-center gap-3">
          <MessageSquare size={30} />
          All Student Feedback
        </h2>
        <div className="alert alert-info shadow-lg">
          <span>No feedback available yet.</span>
        </div>
      </div>
    );
  }

  // Main content
  return (
    <div className="mx-auto p-6 rounded-box">
      <h2 className="text-4xl font-semibold mb-8 flex items-center  gap-3">
        <MessageSquare size={30} />
        All Student Feedback
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {feedbackData.map((item) => (
          <FeedbackCard
            key={item.id}
            feedbackObj={{
              ...item,
              feedback_date: formatDate(item.createdAt),
              reply_date: formatDate(item.repliedAt),
            }}
            isEditing={editingId === item.id}
            onEdit={() => handleEdit(item.id)}
            onCancel={handleCancel}
            onSaveReply={(replyText) => handleSaveReply(item.id, replyText)}
          />
        ))}
      </div>
    </div>
  );
};

export default FeedbackList;
