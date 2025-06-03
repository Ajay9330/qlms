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

  const [usingDummyData, setUsingDummyData] = useState(false);

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  const fetchPendingUsers = async () => {
    dispatch(toggleLoading(true));
    setError(null);
    try {
      const users = await adminService.getPendingUsers();
      setPendingUsers(users.filter(user => !user.isApproved));
      setUsingDummyData(false);
    } catch (err) {
      console.error('API call failed to fetch pending users:', err);
      const filteredDummyPending = dummyData.pendingUsers.filter(user => !user.isApproved);
      setPendingUsers(filteredDummyPending);
      setUsingDummyData(true);
      console.warn('Using dummy pending users due to API failure:', filteredDummyPending);
      setError('Failed to fetch pending users from API. Displaying local dummy data.');
    } finally {
      dispatch(toggleLoading(false));
    }
  };

  const handleApprove = async (userId) => {
    setActionLoadingId(userId);
    setError(null);
    try {
      if (usingDummyData) {
        console.log(`Simulating approval for dummy user: ${userId}`);
        await new Promise(resolve => setTimeout(resolve, 500));
      } else {
        await adminService.approveUser(userId);
      }
      setPendingUsers(prevUsers => prevUsers.filter(user => user._id !== userId));
      console.log(`User ${userId} approved successfully.`);
    } catch (err) {
      setError('Failed to approve user. Please try again.');
      console.error('Error approving user:', err);
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async (userId) => {
    setActionLoadingId(userId);
    setError(null);
    try {
      if (usingDummyData) {
        console.log(`Simulating rejection for dummy user: ${userId}`);
        await new Promise(resolve => setTimeout(resolve, 500));
      } else {
        await adminService.rejectUser(userId);
      }
      setPendingUsers(prevUsers => prevUsers.filter(user => user._id !== userId));
      console.log(`User ${userId} rejected successfully.`);
    } catch (err) {
      setError('Failed to reject user. Please try again.');
      console.error('Error rejecting user:', err);
    } finally {
      setActionLoadingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px] bg-base-100 text-base-content text-xl">
        <span className="loading loading-spinner loading-lg mr-2"></span>
        Loading pending users...
      </div>
    );
  }

  return (
    <div className="p-6 bg-base-100 rounded-box shadow-lg min-h-[400px]">
      {error && (
        <div className="alert alert-error text-error-content mb-4 flex items-center">
          <span className="material-symbols-outlined mr-2">error</span>
          <span>{error}</span>
        </div>
      )}

      {pendingUsers.length === 0 ? (
        <div className="text-center text-lg text-neutral-content p-8 rounded-lg bg-base-200 shadow-md">
          <span className="material-symbols-outlined text-6xl mb-4 text-info">check_circle</span>
          <p>No users awaiting approval at the moment. All clear!</p>
        </div>
      ) : (
        <div className="overflow-x-auto shadow-xl rounded-box">
          <table className="table w-full table-zebra">
            <thead>
              <tr className='bg-base-300'>
                <th className="text-lg text-primary">User</th>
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