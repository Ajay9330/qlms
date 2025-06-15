import React, { useState } from "react";

const FeedbackForm = ({
  onSubmit,
  loading = false,
  error = "",
  initialFeedback = "",
  initialRating = 5,
  onCancel,
}) => {
  const [feedback, setFeedback] = useState(initialFeedback);
  const [rating, setRating] = useState(initialRating);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (feedback.trim()) {
      onSubmit({ feedback, rating });
      setFeedback("");
      setRating(5);
    }
  };

  return (
    <form
      className="p-6 max-w-lg mx-auto flex flex-col gap-4 bg-base-100 border border-base-300 rounded-2xl shadow-xl"
      onSubmit={handleSubmit}
    >
      <label className="font-bold text-base-content/80">
        Your Feedback
        <textarea
          className="textarea textarea-bordered mt-2 w-full min-h-[90px] focus:outline-primary transition"
          placeholder="Write your feedback..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          required
          disabled={loading}
        />
      </label>
      <div className="flex items-center gap-4">
        <label className="font-semibold text-base-content/70">
          Rating: <span className="font-bold text-primary">{rating}</span>
        </label>
        <input
          type="range"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="range range-primary w-full"
          disabled={loading}
        />
      </div>
      <div className="flex gap-2 mt-2">
        <button
          type="submit"
          className="btn btn-success px-6"
          disabled={loading}
        >
          Submit
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
        )}
      </div>
      {error && (
        <div className="alert alert-error py-2 px-3 rounded text-sm mt-2">
          {error}
        </div>
      )}
    </form>
  );
};

export default FeedbackForm;
