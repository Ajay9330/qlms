import React, { useEffect, useState } from "react";
import { GraduationCap, Pencil, ExternalLink, Calendar, Clock } from "lucide-react";
import { useSelector } from "react-redux";
import { selectUserRole } from "../../appstore/slices/authSlice";
import { Link } from "react-router";
import checklistService from "../../services/checklistService";

const getFallbackImage = (title = "") =>
  `https://picsum.photos/seed/${title
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 30)}/600/400`;

const getTeacherFallbackImage = (name = "") =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&background=random&size=64`;

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const formatTime = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const CourseCard = ({ course, onEdit = () => {} }) => {
  const role = useSelector(selectUserRole);
  const isStudent = role === "student";
  const isAdmin = role === "admin";

  const [progressValue, setProgressValue] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(isStudent);

  useEffect(() => {
    const fetchCompletion = async () => {
      if (isStudent && course?.id) {
        setLoadingProgress(true);
        try {
          const data = await checklistService.getCourseCompletionPercentage(course.id);
          setProgressValue(Math.round(data.completionPercentage || 0));
        } catch {
          setProgressValue(0);
        } finally {
          setLoadingProgress(false);
        }
      }
    };
    fetchCompletion();
  }, [isStudent, course?.id]);

  const handleEdit = () => onEdit(course);

  // Hide teacher info if teacher is a student
  const showTeacherInfo = course.teacher?.role !== "STUDENT";

  return (
    <div
      className="card card-border cursor-pointer p-2 bg-base-100 shadow-lg rounded-2xl flex flex-col hover:shadow-xl hover:shadow-primary/40 transition-shadow duration-300"
      style={{ width: 280, height: 350 }}
      role="region"
      aria-label={`Course card for ${course.title}`}
    >
      {/* Progress bar for students */}
      {isStudent && (
        <div className="flex items-center gap-2 px-4 py-1.5 bg-base-100/80 backdrop-blur-md z-10 rounded-t-2xl">
          <progress
            className={`progress flex-grow h-2 ${
              progressValue === 100 ? "progress-success" : "progress-primary"
            }`}
            value={progressValue}
            max="100"
            aria-valuenow={progressValue}
            aria-valuemin={0}
            aria-valuemax={100}
          />
          <span className="text-xs font-semibold w-12 text-right tabular-nums">
            {loadingProgress ? "..." : `${progressValue}%`}
          </span>
        </div>
      )}

      <figure className="h-32 overflow-hidden rounded-t-2xl">
        <img
          src={course.imageUrl || getFallbackImage(course.title)}
          alt={course.title}
          className="object-cover w-full h-full"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://picsum.photos/600/400?random=1";
          }}
        />
      </figure>

      <div className="card-body flex flex-col px-4 py-2 gap-2 flex-grow">
        <h2
          className="card-title text-lg flex items-center gap-2 truncate"
          title={course.title}
        >
          <GraduationCap className="w-5 h-5 text-primary shrink-0" />
          <span className="truncate">{course.title}</span>
        </h2>

        {/* Teacher Info (HIDDEN if teacher is a student) */}
        {showTeacherInfo && (
          <div className="flex items-center gap-2 text-sm opacity-80 mb-1">
            <img
              src={
                course.teacher.imageURL ||
                getTeacherFallbackImage(course.teacher.name)
              }
              alt={course.teacher.name}
              className="w-6 h-6 rounded-full object-cover border border-gray-300 shrink-0"
              loading="lazy"
            />
            <span className="truncate" title={course.teacher.name}>
              {course.teacher.email}
            </span>
          </div>
        )}

        <div className="flex justify-between gap-4 text-xs text-base-content mb-2 badge badge-soft badge-secondary w-full">
          <div
            className="flex items-center gap-1"
            title={`Created on ${new Date(course.createdAt).toLocaleString()}`}
          >
            <Calendar className="w-4 h-4" />
            <span>{formatDate(course.createdAt)}</span>
          </div>
          <div className="flex items-center gap-1" title={`Created at ${formatTime(course.createdAt)}`}>
            <Clock className="w-4 h-4" />
            <span>{formatTime(course.createdAt)}</span>
          </div>
        </div>

        <p
          className=" text-base-content line-clamp-2 flex-grow"
          title={course.description}
        >
          {course.description}
        </p>

        <div className="card-actions justify-between mt-auto">
          {isAdmin && (
            <button
              onClick={handleEdit}
              className="btn btn-sm btn-outline btn-primary flex items-center gap-1"
              aria-label={`Edit course ${course.title}`}
            >
              <Pencil className="w-4 h-4" />
              Edit
            </button>
          )}
          <Link to={course.id}>
            <button
              className="btn btn-sm btn-outline btn-secondary flex items-center gap-1"
              aria-label={`View course ${course.title}`}
            >
              <ExternalLink className="w-4 h-4" />
              View
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
