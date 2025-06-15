import React from 'react';
import {
  StickyNote,
  Code2,
  Calendar,
  Clock,
  CircleUser,
  FolderKanban,
  ExternalLink,
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { selectUserId } from '../appstore/slices/authSlice';

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return isNaN(date) ? "Invalid date" : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
};

const formatTime = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return isNaN(date) ? "Invalid time" : date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
};

const roleBadgeClass = (role) => {
  switch (role) {
    case 'ADMIN':   return 'badge-error badge-outline';
    case 'TEACHER': return 'badge-secondary badge-outline';
    case 'STUDENT': return 'badge-accent badge-outline';
    default:        return 'badge-ghost';
  }
};

const ItemCard = ({ item, onView }) => {
  const isNote = item.type === 'notes';
  const title = isNote ? item.title : item.language;
  const content = isNote ? item.note : item.description;
  const date = item.updatedAt || item.createdAt;
  const currentUserId = useSelector(selectUserId);
  const isMine = item.user && currentUserId && item.user.id === currentUserId;

  return (
    <div
      className={
        `bg-base-100 p-4 rounded-2xl hover:outline transition-shadow duration-300 cursor-pointer ` +
        (isMine
          ? ' outline-accent outline   shadow-lg shadow-primary/50'
          : 'border-gray-200 shadow-lg hover:shadow-xl')
      }
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        {isNote
          ? <StickyNote className="w-6 h-6 text-primary" />
          : <Code2 className="w-6 h-6 text-warning" />}
        <span className="font-bold text-lg truncate" title={title || "Untitled"}>
          {title || "Untitled"}
        </span>
        <span className={`ml-auto badge badge-lg ${isNote ? "badge-info badge-soft" : "badge-success badge-soft"}`}>
          {isNote ? "Note" : (item.language || "Code")}
        </span>
      </div>

      {/* Course & Topic */}
      {item.topic && (
        <div className="flex items-center gap-2 text-xl mb-1">
          <FolderKanban className="w-4 h-4 text-secondary" />
          <span className="badge badge-xs badge-outline font-semibold truncate">
            {item.topic.course?.title ?? 'General'}
          </span>
          <span className="text-gray-400 font-bold">/</span>
          <span className="badge badge-xs badge-outline badge-success font-semibold truncate">
            {item.topic.name}
          </span>
        </div>
      )}

      {/* Date & Time */}
      <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
        <span className="flex items-center gap-1">
          <Calendar className="w-4 h-4 text-info" />
          <span className="badge badge-ghost badge-xs">{formatDate(date)}</span>
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-4 h-4 text-warning" />
          <span className="badge badge-ghost badge-xs">{formatTime(date)}</span>
        </span>
      </div>

      {/* Content Preview */}
      <p className="text-sm  line-clamp-3 h-16 italic">
        {content || "No content preview."}
      </p>

      {/* Divider */}
      <div className="border-t border-gray-100 my-1"></div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-1">
        <div className="flex items-center gap-2 text-xs">
          {item.user && (
            <>
              <CircleUser className="w-4 h-4 text-base-content/60" />
              <span className="font-semibold">
                {isMine ? 'Me' : (item.user.name || 'Unknown')}
              </span>
              <span className={`badge badge-xs capitalize ${roleBadgeClass(item.user.role)} font-bold`}>
                {item.user.role?.toLowerCase() || 'user'}
              </span>
              {isMine && (
                <span className="badge badge-xs badge-primary badge-outline ml-2 animate-pulse">
                  My {isNote ? "Note" : "Code"}
                </span>
              )}
            </>
          )}
        </div>
        <button
          className={`btn btn-neutral ${isMine ? 'border-primary border-2' : ''}`}
          onClick={() => onView(item)}
          title="View Details"
        >
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ItemCard;
