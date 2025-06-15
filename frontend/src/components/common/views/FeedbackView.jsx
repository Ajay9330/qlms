import React, { useState, useEffect } from "react";
import feedbackService from "../../../services/feedbackService";
import { Plus } from "lucide-react";
import FeedbackCard from "../editor/feedbackCard";
import FeedbackForm from "../editor/feedbackForm";

const FeedbackView = ({ courseId, topicId }) => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddFeedback, setShowAddFeedback] = useState(false);

  // Form state for creating new feedback
  const [feedbackError, setFeedbackError] = useState("");
  const [feedbackSuccess, setFeedbackSuccess] = useState("");

  // Fetch feedbacks for the current user (teacher or student)
  const fetchFeedbacks = async () => {
    if (!topicId) {
      setFeedbacks([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      // Pass both courseId and topicId if available
      const res = await feedbackService.getFeedbacksForCurrentUser({ topicId, courseId });
      // Support both array and object with .feedbacks
      const data = Array.isArray(res.feedbacks)
        ? res.feedbacks
        : Array.isArray(res)
        ? res
        : [];
      setFeedbacks(data);
    } catch (err) {
      console.error("Failed to fetch feedback:", err);
      setError("Could not load feedback for this topic.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setShowAddFeedback(false);
    fetchFeedbacks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId, courseId]);

  const handleAddFeedback = async ({ feedback, rating }) => {
    setFeedbackError("");
    setFeedbackSuccess("");
    try {
      await feedbackService.createFeedback(topicId, { feedback, rating });
      setShowAddFeedback(false);
      setFeedbackSuccess("Feedback submitted successfully!");
      fetchFeedbacks();
    } catch (err) {
      setFeedbackError(err?.response?.data?.message || "Failed to add feedback.");
    }
  };

  // Placeholder for reply save (implement as needed)
  const handleSaveReply = (id, replyText) => {
    setFeedbacks((prev) =>
      prev.map((fb) =>
        fb.id === id
          ? { ...fb, reply: replyText, reply_date: new Date().toISOString().split("T")[0] }
          : fb
      )
    );
  };

  if (loading) return <div className="p-4 text-center">Loading Feedback...</div>;
  if (error) return <div className="p-4 text-error text-center">{error}</div>;

  return (
    <div className="h-full">
      <button
        className="btn btn-primary my-4"
        onClick={() => setShowAddFeedback((v) => !v)}
      >
        <Plus className="w-4 h-4 mr-2" /> {showAddFeedback ? "Cancel" : "Add Feedback"}
      </button>

      {showAddFeedback && (
        <FeedbackForm
          onSubmit={handleAddFeedback}
          loading={false}
          error={feedbackError}
          onCancel={() => setShowAddFeedback(false)}
        />
      )}

      {feedbackSuccess && !showAddFeedback && (
        <p className="text-success p-4">{feedbackSuccess}</p>
      )}

      <div className="mx-auto max-w-7xl p-6 bg-base-200 rounded-box shadow-xl">
        <h2 className="text-4xl font-semibold mb-8 text-center text-primary flex items-center justify-center gap-3">
          All Student Feedback
        </h2>
        {feedbacks.length === 0 ? (
          <div className="alert alert-info shadow-lg">
            <span>No feedback available yet.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {feedbacks.map((fb) => (
              <FeedbackCard
                key={fb.id}
                feedbackObj={fb}
                onSaveReply={(replyText) => handleSaveReply(fb.id, replyText)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackView;
