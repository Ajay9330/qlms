import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Search, StickyNote, Code2 } from "lucide-react";
import { selectUserRole, selectUserId } from "../appstore/slices/authSlice";
import notesService from "../services/notesService";
import codeService from "../services/codeService";
import NoteEditor from "./common/editor/NoteEditor";
import CodeEditor from "./common/editor/CodeEditor";
import ItemCard from "./ItemCard";

// Define constants for type safety and clarity
const TabTypes = {
  NOTES: "notes",
  CODES: "codes",
  ALL: "all",
};

// Helper functions are now co-located with the component that uses them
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

const roleBadge = (role) => {
  switch (role) {
    case 'ADMIN': return 'badge-error text-white';
    case 'TEACHER': return 'badge-secondary text-white';
    case 'STUDENT': return 'badge-accent text-white';
    default: return 'badge-ghost';
  }
};


const NotesCodeDashboard = () => {
  const role = useSelector(selectUserRole);
  const userId = useSelector(selectUserId);

  const [activeTab, setActiveTab] = useState(TabTypes.ALL);
  const [searchTerm, setSearchTerm] = useState("");
  const [notes, setNotes] = useState([]);
  const [codes, setCodes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState(null);
  const [modalItem, setModalItem] = useState(null);
  const [modalError, setModalError] = useState("");

  const fetchNotesAndCodes = async () => {
    setLoading(true);
    try {
      const params = role === 'admin' ? {} : { userId };
      const [notesRes, codesRes] = await Promise.all([
        notesService.getNotes(params),
        codeService.getCodes(params),
      ]);
      const notesArr = Array.isArray(notesRes.notes) ? notesRes.notes : Array.isArray(notesRes) ? notesRes : [];
      const codesArr = Array.isArray(codesRes.codes) ? codesRes.codes : Array.isArray(codesRes) ? codesRes : [];
      setNotes(notesArr);
      setCodes(codesArr);
    } catch (err) {
      console.error("Failed to fetch data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchNotesAndCodes();
  }, [userId, role]);

  const allData = [
    ...notes.map((item) => ({ ...item, type: TabTypes.NOTES })),
    ...codes.map((item) => ({ ...item, type: TabTypes.CODES })),
  ].sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));

  const dataToShow = allData.filter((item) => {
    const isInTab = activeTab === TabTypes.ALL || item.type === activeTab;
    const searchContent = `${item.title || ""} ${item.language || ""} ${item.description || ""} ${item.note || ""} ${item.user?.name || ""} ${item.topic?.name || ""} ${item.topic?.course?.title || ""}`.toLowerCase();
    return isInTab && searchContent.includes(searchTerm.toLowerCase());
  });

  const handleOpenModal = (item) => {
    // FIX: Directly use the item's type. This is safer.
    setModalTab(item.type);
    setModalItem(item);
    setModalError("");
    setModalOpen(true);
    setTimeout(() => document.getElementById("dashboard_modal")?.showModal(), 0);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    document.getElementById("dashboard_modal")?.close();
  };

  const handleSaveSuccess = async () => {
    await fetchNotesAndCodes();
    handleCloseModal();
  };

  const handleSaveCodeWithError = async (payload) => {
    try {
      await (payload.id ? codeService.updateCode(payload) : codeService.createCode(payload));
      await handleSaveSuccess();
    } catch (err) {
      setModalError(err?.response?.data?.message || err?.message || "Failed to save code");
    }
  };

  return (
    <div className="container mx-auto p-4 text-base-content min-h-screen">
      <article className="prose max-w-none">
        <h2 className="text-center !mb-6">Notes & Snippets</h2>
      </article>

      <div className="flex justify-center mb-6">
        <div className="form-control w-full max-w-xl">
          <label className="input input-bordered flex items-center gap-2 shadow-sm">
            <Search className="w-4 h-4 text-base-content/50" />
            <input type="text" className="grow bg-transparent" placeholder="Search by title, content, author, course..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="flex justify-center mb-8">
        <ul className="menu bg-base-200 lg:menu-horizontal rounded-box shadow-md">
          <li>
            <button className={activeTab === TabTypes.NOTES ? "menu-active" : ""} onClick={() => setActiveTab(TabTypes.NOTES)}>
              <StickyNote className="w-4 h-4" /> Notes
            </button>
          </li>
          <li>
            <button className={activeTab === TabTypes.CODES ? "menu-active" : ""} onClick={() => setActiveTab(TabTypes.CODES)}>
              <Code2 className="w-4 h-4" /> Code
            </button>
          </li>
          <li>
            <button className={activeTab === TabTypes.ALL ? "menu-active" : ""} onClick={() => setActiveTab(TabTypes.ALL)}>
              📚 All
            </button>
          </li>
        </ul>
      </div>

      {loading ? (
        <div className="text-center pt-16"><span className="loading loading-dots loading-lg text-primary"></span></div>
      ) : dataToShow.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {dataToShow.map((item) => (
            <ItemCard key={item.id} item={item} onView={handleOpenModal} formatDate={formatDate} formatTime={formatTime} roleBadge={roleBadge} />
          ))}
        </div>
      ) : (
        <div className="text-center text-base-content/60 pt-16">
          <h3 className="text-xl font-semibold">No Results Found</h3>
          <p>Try adjusting your search or selected tab.</p>
        </div>
      )}

      <dialog id="dashboard_modal" className="modal">
        <div className="modal-box w-11/12 max-w-5xl">
          <form method="dialog" className="absolute right-2 top-2 z-50">
            <button className="btn btn-sm btn-circle btn-ghost" onClick={handleCloseModal} type="button">✕</button>
          </form>
          {/* FIX: Check for the exact type string from TabTypes */}
          {modalTab === TabTypes.NOTES && modalItem && <NoteEditor note={modalItem} onSaveSuccess={handleSaveSuccess} />}
          {modalTab === TabTypes.CODES && modalItem && (
            <>
              {modalError && <div className="alert alert-error mb-2"><span>{modalError}</span></div>}
              <CodeEditor code={modalItem} onSave={handleSaveCodeWithError} onCancel={handleCloseModal} />
            </>
          )}
        </div>
        <form method="dialog" className="modal-backdrop">
          <button onClick={handleCloseModal}>close</button>
        </form>
      </dialog>
    </div>
  );
};

export default NotesCodeDashboard;