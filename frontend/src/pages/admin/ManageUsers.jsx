import React, { useState, useEffect } from 'react';
import { ApproveUsers } from './ApproveUsers';
import dummyData from '../../data/dummyData.json';
import adminService from '../../services/adminService';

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
      } finally {
        console.log("working");
      }
    };

    fetchApprovedUsers();
  }, []);

  const handleToggleStatus = async (userId, currentStatus) => {
    setToggleLoadingId(userId);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setApprovedUsers(prevUsers =>
        prevUsers.map(user =>
          user._id === userId ? { ...user, enabled: !currentStatus } : user
        )
      );
      console.log(`User ${userId} status toggled to ${!currentStatus}`);
    } catch (error) {
      console.error('Failed to toggle user status:', error);
    } finally {
      setToggleLoadingId(null);
    }
  };

  return (
    <div className="overflow-x-auto shadow-xl rounded-box">
      <table className="table w-full table-zebra">
        <thead>
          <tr className="bg-base-200">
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
              <td colSpan="5" className="text-center py-4 text-neutral-content">No approved users found.</td>
            </tr>
          ) : (
            approvedUsers.map(user => (
              <tr key={user._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle w-12 h-12">
                        <img src={user.imageUrl || 'https://i.pravatar.cc/150?img=33'} alt={`${user.name || 'User'} Avatar`} />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{user.name || 'N/A'}</div>
                      <div className="text-sm opacity-50">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="capitalize">{user.role || 'N/A'}</td>
                <td>
                  {user.isProfileCompleted ? (
                    <span className="badge badge-success badge-sm">Yes</span>
                  ) : (
                    <span className="badge badge-warning badge-sm">No</span>
                  )}
                </td>
                <td>{new Date(user.registeredOn).toLocaleDateString()}</td>
                <td className="text-center">
                  <input
                    type="checkbox"
                    className="toggle toggle-success"
                    checked={user.enabled}
                    onChange={() => handleToggleStatus(user._id, user.enabled)}
                    disabled={toggleLoadingId === user._id}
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

const RejectedUsersTable = () => {
  const rejectedUsers = dummyData.rejectedUsers;

  return (
    <div className="overflow-x-auto shadow-xl rounded-box">
      <table className="table w-full table-zebra">
        <thead>
          <tr className="bg-base-200">
            <th className="text-lg text-primary">User</th>
            <th className="text-lg text-primary">Role</th>
            <th className="text-lg text-primary">Profile Completed</th>
            <th className="text-lg text-primary">Registered On</th>
          </tr>
        </thead>
        <tbody>
          {rejectedUsers.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-4 text-neutral-content">No rejected users found.</td>
            </tr>
          ) : (
            rejectedUsers.map(user => (
              <tr key={user._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle w-12 h-12">
                        <img src={user.imageUrl || 'https://i.pravatar.cc/150?img=33'} alt={`${user.name || 'User'} Avatar`} />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{user.name || 'N/A'}</div>
                      <div className="text-sm opacity-50">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="capitalize">{user.role || 'N/A'}</td>
                <td>
                  {user.isProfileCompleted ? (
                    <span className="badge badge-success badge-sm">Yes</span>
                  ) : (
                    <span className="badge badge-warning badge-sm">No</span>
                  )}
                </td>
                <td>{new Date(user.registeredOn).toLocaleDateString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export const ManageUsers = () => {
  const [activeTab, setActiveTab] = useState('pending');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'pending':
        return (
          <div className="p-6 bg-base-100 rounded-box shadow-lg min-h-[400px]">
            <ApproveUsers />
          </div>
        );
      case 'approved':
        return (
          <div className="p-6 bg-base-100 rounded-box shadow-lg min-h-[400px]">
            <ApprovedUsersTable />
          </div>
        );
      case 'rejected':
        return (
          <div className="p-6 bg-base-100 rounded-box shadow-lg min-h-[400px]">
            <RejectedUsersTable />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto p-4 text-base-content min-h-[calc(100vh-64px)]">
      <h2 className="text-4xl font-bold mb-8 text-center text-primary">User Management</h2>

      <div className="flex justify-center mb-8">
        <ul className="menu bg-base-200 lg:menu-horizontal rounded-box shadow-md">
          <li>
            <a
              className={activeTab === 'pending' ? 'menu-active' : ''}
              onClick={() => setActiveTab('pending')}
            >
              <span className="material-symbols-outlined text-xl">hourglass_empty</span>
              Pending Users
              <span className="badge badge-xs badge-warning">NEW</span>
            </a>
          </li>
          <li>
            <a
              className={activeTab === 'approved' ? 'menu-active' : ''}
              onClick={() => setActiveTab('approved')}
            >
              <span className="material-symbols-outlined text-xl">check_circle</span>
              Approved Users
            </a>
          </li>
          <li>
            <a
              className={activeTab === 'rejected' ? 'menu-active' : ''}
              onClick={() => setActiveTab('rejected')}
            >
              <span className="material-symbols-outlined text-xl">cancel</span>
              Rejected Users
            </a>
          </li>
        </ul>
      </div>

      <div className="mt-4">
        {renderTabContent()}
      </div>
    </div>
  );
};