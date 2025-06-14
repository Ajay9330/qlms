// src/components/CourseTopicEditor/views/FeedbackView.js

import React, { useState, useEffect } from "react";
import FeedbackList from "../../FeedbackList";
import feedbackService from "../../../services/feedbackService";
import { Plus } from "lucide-react";

const FeedbackView = ({ courseId, topicId }) => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddFeedback, setShowAddFeedback] = useState(false);

  // Form state for creating new feedback
  const [newFeedback, setNewFeedback] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [feedbackError, setFeedbackError] = useState("");
  const [feedbackSuccess, setFeedbackSuccess] = useState("");

  const fetchFeedbacks = () => {
    if (!topicId) {
        setFeedbacks([]);
        setLoading(false);
        return;
    };
    setLoading(true);
    setError(null);
    feedbackService
      .getFeedbacksByTopicId(topicId)
      .then((res) => setFeedbacks(res.feedbacks || res || []))
      .catch((err) => {
        console.error("Failed to fetch feedback:", err);
        setError("Could not load feedback for this topic.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setShowAddFeedback(false);
    fetchFeedbacks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId]);

  const handleAddFeedback = async (e) => {
    e.preventDefault();
    setFeedbackError("");
    setFeedbackSuccess("");
    if (!newFeedback.trim()) {
      setFeedbackError("Feedback cannot be empty.");
      return;
    }
    try {
      await feedbackService.createFeedback(topicId, { feedback: newFeedback, rating: newRating });
      setNewFeedback("");
      setNewRating(5);
      setShowAddFeedback(false);
      setFeedbackSuccess("Feedback submitted successfully!");
      fetchFeedbacks(); // Refresh the list after creation
    } catch (err) {
      setFeedbackError(err?.response?.data?.message || "Failed to add feedback.");
    }
  };
  
  if (loading) return <div className="p-4 text-center">Loading Feedback...</div>;
  if (error) return <div className="p-4 text-error text-center">{error}</div>;

  return (
    <div className="h-full">
      <button className="btn btn-primary my-4" onClick={() => setShowAddFeedback((v) => !v)}>
        <Plus className="w-4 h-4 mr-2" /> {showAddFeedback ? "Cancel" : "Add Feedback"}
      </button>

      {showAddFeedback && (
        <form className="p-4 max-w-xl mx-auto flex flex-col gap-3 bg-base-200 rounded" onSubmit={handleAddFeedback}>
            <textarea className="textarea textarea-bordered" placeholder="Write your feedback..." value={newFeedback} onChange={(e) => setNewFeedback(e.target.value)} required />
            <label className="font-semibold">Rating: {newRating}</label>
            <input type="range" min="1" max="5" value={newRating} onChange={(e) => setNewRating(Number(e.target.value))} className="range" />
            <div className="flex gap-2"><button type="submit" className="btn btn-success">Submit</button></div>
            {feedbackError && <p className="text-error">{feedbackError}</p>}
        </form>
      )}

      {feedbackSuccess && !showAddFeedback && <p className="text-success p-4">{feedbackSuccess}</p>}
      
      {/* The component that renders the list of all feedbacks */}
      <FeedbackList courseId={courseId} topicId={topicId} feedbacks={feedbacks} />
    </div>
  );
};

export default FeedbackView;