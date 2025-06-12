import React, { useState } from "react";
import { Link } from "react-router";
import {
  StickyNote,
  Code2,
  ExternalLink,
  Calendar,
  Clock,
  Pencil,
  Search,
} from "lucide-react";
import { useSelector } from "react-redux";
import { selectUserRole } from "../appstore/slices/authSlice";

import notes from "../data/notes.json";
import codes from "../data/codes.json";

const TabTypes = {
  NOTES: "notes",
  CODES: "codes",
  ALL: "all",
};

const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const formatTime = (dateString) =>
  new Date(dateString).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });

const NotesCodeDashboard = () => {
  const role = useSelector(selectUserRole);
  const isAdmin = role === "admin";

  const [activeTab, setActiveTab] = useState(TabTypes.NOTES);
  const [searchTerm, setSearchTerm] = useState("");

  const allData = [
    ...notes.map((item) => ({ ...item, type: TabTypes.NOTES })),
    ...codes.map((item) => ({ ...item, type: TabTypes.CODES })),
  ];

  const dataToShow = allData.filter((item) => {
    const isInTab =
      activeTab === TabTypes.ALL || item.type === activeTab;
    const matchesSearch = `${item.title || item.language} ${item.description || item.note}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return isInTab && matchesSearch;
  });

  const renderCard = (item) => {
    const isNote = item.type === TabTypes.NOTES;
    const title = isNote ? item.title : item.language;
    const content = isNote ? item.note : item.description;
    const id = item.id;
    const date = item.date;

    return (
      <div
        key={id}
        className="card bg-base-100 shadow-md border border-base-300 rounded-2xl hover:shadow-xl hover:shadow-primary/40 transition-shadow duration-300 p-4 flex flex-col justify-between"
      >
        <div className="flex flex-col gap-2">
          <h2 className="card-title text-lg flex items-center gap-2">
            {isNote ? (
              <StickyNote className="w-5 h-5 text-primary" />
            ) : (
              <Code2 className="w-5 h-5 text-primary" />
            )}
            <span>{title}</span>
          </h2>

          <div className="flex items-center justify-between text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {formatTime(date)}
            </span>
          </div>

          <p className="text-xs text-gray-600 line-clamp-3">{content}</p>
        </div>

        <div className="card-actions justify-between pt-4">
          {isAdmin && (
            <button className="btn btn-sm btn-outline btn-primary flex items-center gap-1">
              <Pencil className="w-4 h-4" />
              Edit
            </button>
          )}
          <Link to={`/${item.type}/${id}`}>
            <button className="btn btn-sm btn-outline btn-secondary flex items-center gap-1">
              <ExternalLink className="w-4 h-4" />
              View
            </button>
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto p-4 text-base-content min-h-[calc(100vh-64px)]">
      <h2 className="text-4xl font-bold mb-4 text-center text-primary">
        Notes & Snippets
      </h2>

      {/* Centered Search Bar */}
      <div className="flex justify-center mb-6">
        <div className="form-control w-full max-w-xl flex justify-center">
          <label className="input input-bordered flex items-center gap-2">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              className="grow"
              placeholder="Search notes or code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <ul className="menu bg-base-200 lg:menu-horizontal rounded-box shadow-md">
          <li>
            <a
              className={activeTab === TabTypes.NOTES ? "menu-active" : ""}
              onClick={() => setActiveTab(TabTypes.NOTES)}
            >
              <StickyNote className="w-4 h-4" />
              Notes
              <span className="badge badge-xs badge-primary">Text</span>
            </a>
          </li>
          <li>
            <a
              className={activeTab === TabTypes.CODES ? "menu-active" : ""}
              onClick={() => setActiveTab(TabTypes.CODES)}
            >
              <Code2 className="w-4 h-4" />
              Code Snippets
              <span className="badge badge-xs badge-primary">Code</span>
            </a>
          </li>
          <li>
            <a
              className={activeTab === TabTypes.ALL ? "menu-active" : ""}
              onClick={() => setActiveTab(TabTypes.ALL)}
            >
              📚 All
              <span className="badge badge-xs badge-primary">All</span>
            </a>
          </li>
        </ul>
      </div>

      {/* Cards */}
      {dataToShow.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {dataToShow.map(renderCard)}
        </div>
      ) : (
        <div className="text-center text-gray-400 mt-16">
          No matching notes or code snippets found.
        </div>
      )}
    </div>
  );
};

export default NotesCodeDashboard;
