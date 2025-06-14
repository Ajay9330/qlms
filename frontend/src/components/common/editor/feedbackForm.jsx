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
      className="p-4 max-w-xl mx-auto flex flex-col gap-3 bg-base-200 rounded"
      onSubmit={handleSubmit}
    >
      <textarea
        className="textarea textarea-bordered"
        placeholder="Write your feedback..."
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        required
        disabled={loading}
      />
      <label className="font-semibold">Rating: {rating}</label>
      <input
        type="range"
        min="1"
        max="5"
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="range"
        disabled={loading}
      />
      <div className="flex gap-2">
        <button type="submit" className="btn btn-success" disabled={loading}>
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
      {error && <p className="text-error">{error}</p>}
    </form>
  );
};

export default FeedbackForm;
