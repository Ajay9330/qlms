import React, { useState } from "react";
import { GraduationCap, Pencil,ExternalLink } from "lucide-react";
import { useSelector } from "react-redux";
import { selectUserRole } from "../../appstore/slices/authSlice";

/* fallback image */
const getFallbackImage = (title = "") =>
  `https://picsum.photos/seed/${title
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 30)}/600/400`;

const CourseCard = ({ course, onEdit = () => {} }) => {
  const role = useSelector(selectUserRole); // "student" | "admin" | "teacher"
  const isStudent = role === "student";
  const isAdmin = role === "admin";
  const [isComplete, setIsComplete] = useState(course.progress === 100);
  const progressValue = isComplete ? 100 : course.progress;

  const toggleComplete = () => setIsComplete((p) => !p);
  const handleEdit = () => onEdit(course);

  return (
    <div
      className="  bg-base-100 border border-primary/40
                 rounded-2xl overflow-hidden shadow-lg transition-transform duration-300
                 hover:cursor-pointer hover:shadow-xl hover:shadow-primary/30"
    >
      {/* ──────── TOP PROGRESS (STUDENT ONLY) ──────── */}
      {isStudent && (
        <div className=" inset-x-0 top-0 flex items-center gap-2.5 px-4 py-2.5
                        bg-base-100/80 backdrop-blur-md z-10">
          <input
            type="checkbox"
            className="checkbox checkbox-success checkbox-sm"
            checked={isComplete}
            onChange={toggleComplete}
          />
          <progress
            className={`progress w-full h-2 ${
              isComplete ? "progress-success" : "progress-primary"
            }`}
            value={progressValue}
            max="100"
          />
          <span className="text-xs font-semibold w-9 text-right tabular-nums">
            {progressValue}%
          </span>
        </div>
      )}

      {/* ──────── THUMBNAIL ──────── */}
      <figure className="">
        <div className="">
          <img
            src={course.cover || getFallbackImage(course.title)}
            alt={course.title}
            className="h-40 w-full object-cover rounded-b-md"
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://picsum.photos/600/400?random=1";
            }}
          />
        </div>
      </figure>

      {/* ──────── CARD BODY ──────── */}
      <div className="card-body px-4 py-3 gap-2.5">
        <h2 className="card-title text-lg">
          <GraduationCap className="w-5 h-5 text-primary" />
          <span>{course.title}</span>
        </h2>

        <p className="text-sm opacity-70">{course.teacher}</p>
        <p className="text-xs text-gray-500 line-clamp-2">
          {course.description}
        </p>

        {/* ──────── ACTIONS ──────── */}
        <div className="card-actions justify-between mt-auto">

        {isAdmin && (
            <button
              onClick={handleEdit}
              className="btn btn-md btn-soft"
            >
              <Pencil className="w-4 h-4" />
              Edit
            </button>
          )}
          <button
            className="btn btn-md btn-soft"
          >
            <ExternalLink/>
          </button>

        </div>
      </div>
    </div>
  );
};

export default CourseCard;
