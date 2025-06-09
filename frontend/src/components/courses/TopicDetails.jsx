// src/pages/courses/TopicDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import topicService from "../../services/topicService";

const TopicDetail = () => {
  const { topicId } = useParams();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    topicService.getTopicById(topicId)
      .then(setTopic)
      .catch(err => setError(err.message || "Failed to load topic"))
      .finally(() => setLoading(false));
  }, [topicId]);

  if (loading) return <p>Loading topic details...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;
  if (!topic) return <p>Topic not found</p>;

  return (
    <article>
      <h3 className="text-lg font-semibold mb-2">{topic.name}</h3>
      <div>{topic.content}</div>
    </article>
  );
};

export default TopicDetail;
