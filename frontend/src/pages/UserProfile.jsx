import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectUserEmail,
  selectname,
  selectUserImageUrl,
  selectUserRole,
  selectIsProfileCompleted,
  updateUserProfile,
  profileCompleted,
} from '../appstore/slices/authSlice';
import authService from '../services/authService';

export const UserProfile = () => {
  const dispatch = useDispatch();

  const userEmail = useSelector(selectUserEmail);
  const displayName = useSelector(selectname);
  const imageURL = useSelector(selectUserImageUrl);
  const role = useSelector(selectUserRole);
  const isProfileCompleted = useSelector(selectIsProfileCompleted);

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: displayName || '',
    imageURL: imageURL || '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setFormData({
      name: displayName || '',
      imageURL: imageURL || '',
    });
  }, [displayName, imageURL]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = async () => {
    setLoading(true);
    setError('');
    try {
      const updatedProfile = await authService.updateProfile(formData);
      dispatch(updateUserProfile({
        name: updatedProfile.name,
        imageURL: updatedProfile.imageURL,
      }));
      if (!isProfileCompleted && updatedProfile.profileCompleted) {
        dispatch(profileCompleted());
      }
      setEditMode(false);
    } catch (err) {
      setError(err.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: displayName || '',
      imageURL: imageURL || '',
    });
    setEditMode(false);
    setError('');
  };

  const initials = displayName
    ? displayName.charAt(0).toUpperCase()
    : userEmail
    ? userEmail.charAt(0).toUpperCase()
    : 'U';

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-base-300 ">
      <div className="bg-base-200 p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">User Profile</h2>
        <div className="flex flex-col items-center mb-6">
          {imageURL && imageURL.trim() !== "" ? (
            <div className="avatar w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-secondary">
              <img
                src={imageURL}
                alt={displayName ? `${displayName}'s avatar` : 'User avatar'}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="avatar placeholder w-24 h-24 rounded-full bg-neutral text-neutral-content flex items-center justify-center text-4xl font-bold mb-4 border-4 border-secondary">
              <span>{initials}</span>
            </div>
          )}
          <p className="text-xl font-semibold ">
            {displayName || userEmail || "Guest User"}
          </p>
          <p className="text-sm text-gray-400">{userEmail}</p>
          <p className="text-sm text-gray-400 capitalize">Role: {role || "N/A"}</p>
          <p className={`text-sm mt-2 ${isProfileCompleted ? 'text-success' : 'text-warning'}`}>
            Profile Status: {isProfileCompleted ? 'Completed' : 'Incomplete'}
          </p>
        </div>
        {error && <div className="text-error text-center mb-2">{error}</div>}
        {!editMode ? (
          <div className="text-center">
            <button
              onClick={() => setEditMode(true)}
              className="btn btn-primary mt-4 w-full"
            >
              Edit Profile
            </button>
          </div>
        ) : (
          <div className="form-control gap-4"> 
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white">Display Name</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your display name"
                className="input input-bordered w-full bg-gray-700 text-white"
                disabled={loading}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white">Image URL</span>
              </label>
              <input
                type="url"
                name="imageURL"
                value={formData.imageURL}
                onChange={handleInputChange}
                placeholder="Enter image URL"
                className="input input-bordered w-full bg-gray-700 text-white"
                disabled={loading}
              />
            </div>
            <div className="flex gap-4 mt-6">
              <button
                onClick={handleSave}
                className="btn btn-success flex-1"
                disabled={loading}
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
              <button
                onClick={handleCancel}
                className="btn btn-ghost flex-1"
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
