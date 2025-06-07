import { useState, useEffect } from "react";
import adminService from "../../services/adminService";

const ApprovedUsersTable = () => {
  const [approvedUsers, setApprovedUsers] = useState([]);
  const [toggleLoadingId, setToggleLoadingId] = useState(null);

  useEffect(() => {
    const fetchApprovedUsers = async () => {
      try {
        const users = await adminService.getApprovedUsers();
        setApprovedUsers(users);
      } catch (error) {
        console.error("Error fetching approved users:", error);
      }
    };

    fetchApprovedUsers();
  }, []);

  const handleToggleStatus = async (email, currentStatus) => {
    setToggleLoadingId(email);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await adminService.toggleUserStatus(email);
      setApprovedUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.email === email ? { ...user, enabled: !currentStatus } : user
        )
      );
      console.log(`User ${email} status toggled to ${!currentStatus}`);
    } catch (error) {
      console.error("Failed to toggle user status:", error);
    } finally {
      setToggleLoadingId(null);
    }
  };

  return (
    <div className="overflow-x-auto shadow-xl rounded-box">
      <table className="table w-full table-zebra">
        <thead>
          <tr className="bg-base-200">
            <th className="text-lg text-primary">ID</th>
            <th className="text-lg text-primary">User</th>
            <th className="text-lg text-primary">Role</th>
            <th className="text-lg text-primary">Profile Completed</th>
            <th className="text-lg text-primary">Registered On</th>
            <th className="text-lg text-primary text-center">Status</th>
          </tr>
        </thead>
        <tbody>
          {approvedUsers.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center py-4 text-neutral-content">
                No approved users found.
              </td>
            </tr>
          ) : (
            approvedUsers.map((user) => (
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
                <td className="text-center">
                  <input
                    type="checkbox"
                    className="toggle toggle-success"
                    checked={user.enabled}
                    onChange={() =>
                      handleToggleStatus(user.email, user.enabled)
                    }
                    disabled={toggleLoadingId === user.email}
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ApprovedUsersTable;
