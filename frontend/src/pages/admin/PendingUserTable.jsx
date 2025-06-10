import React, { useEffect, useState } from "react";
import adminService from "../../services/adminService";

const PendingUsersTable = () => {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Fetch pending users
  const fetchPendingUsers = async () => {
    setError(null);
    try {
      const users = await adminService.getPendingUsers();
      setPendingUsers(users);
    } catch (err) {
      setError("Failed to fetch pending users.");
    }
  };

  useEffect(() => {
    fetchPendingUsers();
    // eslint-disable-next-line
  }, []);

  // Auto-hide success and error messages after 3 seconds
  useEffect(() => {
    if (successMessage || error) {
      const timer = setTimeout(() => {
        setSuccessMessage(null);
        setError(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, error]);

  // Approve user
  const handleApprove = async (email) => {
    setActionLoadingId(email + "_approve");
    setError(null);
    setSuccessMessage(null);
    try {
      await adminService.approveUser(email);
      setSuccessMessage(`User ${email} approved.`);
      setPendingUsers((prev) => prev.filter((user) => user.email !== email));
    } catch (err) {
      setError(err.message || "Failed to approve user. Please try again.");
    } finally {
      setActionLoadingId(null);
    }
  };

  // Reject user
  const handleReject = async (email) => {
    setActionLoadingId(email + "_reject");
    setError(null);
    setSuccessMessage(null);
    try {
      await adminService.rejectUser(email);
      setSuccessMessage(`User ${email} rejected.`);
      setPendingUsers((prev) => prev.filter((user) => user.email !== email));
    } catch (err) {
      setError(err.message || "Failed to reject user. Please try again.");
    } finally {
      setActionLoadingId(null);
    }
  };

  // Resend reset email
  const handleResendMail = async (email) => {
    setActionLoadingId(email + "_resend");
    setError(null);
    setSuccessMessage(null);
    try {
      await adminService.resendResetEmail(email);
      setSuccessMessage(`Password reset email sent to ${email}.`);
    } catch (err) {
      setError(err.message || "Failed to resend reset email. Please try again.");
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="overflow-x-auto shadow-xl rounded-box">
      <h2 className="text-xl font-bold mb-4">Pending Users</h2>
      {error && (
        <div className="alert alert-error text-error-content mb-4 flex items-center">
          <span className="material-symbols-outlined mr-2">error</span>
          <span>{error}</span>
        </div>
      )}
      {successMessage && (
        <div className="alert alert-success text-success-content mb-4 flex items-center">
          <span className="material-symbols-outlined mr-2">check_circle</span>
          <span>{successMessage}</span>
        </div>
      )}
      <table className="table w-full table-zebra">
        <thead>
          <tr className="bg-base-200">
            <th className="text-lg text-primary">ID</th>
            <th className="text-lg text-primary">User</th>
            <th className="text-lg text-primary">Role</th>
            <th className="text-lg text-primary">Profile Completed</th>
            <th className="text-lg text-primary">Registered On</th>
            <th className="text-lg text-primary text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {pendingUsers.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center py-4 text-neutral-content">
                No pending users found.
              </td>
            </tr>
          ) : (
            pendingUsers.map((user, idx) => (
              <tr key={user.email}>
                <td>{user.id}</td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle w-12 h-12">
                        <img
                          src={
                            user.imageURL ||
                            "https://i.pravatar.cc/150?img=33"
                          }
                          alt={`${user.name || "User"} Avatar`}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{user.name || "N/A"}</div>
                      <div className="text-sm opacity-50">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="capitalize">{user.role || "N/A"}</td>
                <td>
                  {user.profileCompleted ? (
                    <span className="badge badge-success badge-sm">Yes</span>
                  ) : (
                    <span className="badge badge-warning badge-sm">No</span>
                  )}
                </td>
                <td>
                  {user.registrationDateTime
                    ? new Date(user.registrationDateTime).toLocaleString('en-IN')
                    : "N/A"}
                </td>
                <td className="flex flex-wrap gap-2 justify-center">
                  <button
                    className={`btn btn-success btn-xs ${actionLoadingId === user.email + "_approve" ? "loading" : ""}`}
                    onClick={() => handleApprove(user.email)}
                    disabled={!!actionLoadingId}
                  >
                    {actionLoadingId === user.email + "_approve" ? "" : "Approve"}
                  </button>
                  <button
                    className={`btn btn-error btn-xs ${actionLoadingId === user.email + "_reject" ? "loading" : ""}`}
                    onClick={() => handleReject(user.email)}
                    disabled={!!actionLoadingId}
                  >
                    {actionLoadingId === user.email + "_reject" ? "" : "Reject"}
                  </button>
                  <button
                    className={`btn btn-info btn-xs ${actionLoadingId === user.email + "_resend" ? "loading" : ""}`}
                    onClick={() => handleResendMail(user.email)}
                    disabled={!!actionLoadingId}
                  >
                    {actionLoadingId === user.email + "_resend" ? "" : "Resend Mail"}
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PendingUsersTable;
