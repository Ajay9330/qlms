import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import adminService from '../../services/adminService';
import dummyData from '../../data/dummyData.json';
import { toggleLoading } from '../../appstore/slices/uiSlice';

export const ApproveUsers = () => {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [error, setError] = useState(null);
  const [actionLoadingId, setActionLoadingId] = useState(null);

  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.ui.isLoading);

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  const fetchPendingUsers = async () => {
    dispatch(toggleLoading(true));
    setError(null);
    try {
      const users = await adminService.getPendingUsers();
      setPendingUsers(users);
    } catch (err) {
      console.error('API call failed:', err);
      setPendingUsers(dummyData.pendingUsers);
      console.log('Using dummy pending users:', dummyData.pendingUsers);
      // setError('Failed to fetch pending users from API. Displaying dummy data.');
    } finally {
      dispatch(toggleLoading(false));
    }
  };

  const handleApprove = async (userId) => {
    setActionLoadingId(userId);
    try {
      if (pendingUsers === dummyData.pendingUsers) {
        console.log(`Simulating approval for dummy user: ${userId}`);
        await new Promise(resolve => setTimeout(resolve, 500));
      } else {
        await adminService.approveUser(userId);
      }
      setPendingUsers(prevUsers => prevUsers.filter(user => user._id !== userId));
      console.log(`User ${userId} approved successfully.`);
    } catch (err) {
      setError('Failed to approve user. Please try again.');
      console.error(err);
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async (userId) => {
    setActionLoadingId(userId);
    try {
      if (pendingUsers === dummyData.pendingUsers) {
        console.log(`Simulating rejection for dummy user: ${userId}`);
        await new Promise(resolve => setTimeout(resolve, 500));
      } else {
        await adminService.rejectUser(userId);
      }
      setPendingUsers(prevUsers => prevUsers.filter(user => user._id !== userId));
      console.log(`User ${userId} rejected successfully.`);
    } catch (err) {
      setError('Failed to reject user. Please try again.');
      console.error(err);
    } finally {
      setActionLoadingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-base-100 text-base-content text-xl">
        <span className="loading loading-spinner loading-lg mr-2"></span>
        Loading pending users...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-error text-error-content p-4 rounded-lg m-4">
        <span className="material-symbols-outlined mr-2">error</span>
        {error}
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 bg-base-100 text-base-content min-h-[calc(100vh-64px)]">

      {pendingUsers.length === 0 ? (
        <div className="text-center text-lg text-neutral-content p-8 rounded-lg bg-base-200 shadow-md">
          <span className="material-symbols-outlined text-6xl mb-4 text-info">check_circle</span>
          <p>No users awaiting approval at the moment. All clear!</p>
        </div>
      ) : (
        <div className="overflow-x-auto shadow-xl rounded-box">
          <table className="table w-full table-zebra">
            <thead>
              <tr>
                <th className="text-lg text-primary">User</th> {/* Combined name and email */}
                <th className="text-lg text-primary">Role</th>
                <th className="text-lg text-primary">Profile Completed</th>
                <th className="text-lg text-primary">Registered On</th>
                <th className="text-lg text-primary text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingUsers.map(user => (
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
                    <button
                      className={`btn btn-success btn-sm mr-2 ${actionLoadingId === user._id ? 'loading' : ''}`}
                      onClick={() => handleApprove(user._id)}
                      disabled={actionLoadingId !== null}
                    >
                      {actionLoadingId === user._id ? '' : 'Approve'}
                    </button>
                    <button
                      className={`btn btn-error btn-sm ${actionLoadingId === user._id ? 'loading' : ''}`}
                      onClick={() => handleReject(user._id)}
                      disabled={actionLoadingId !== null}
                    >
                      {actionLoadingId === user._id ? '' : 'Reject'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};