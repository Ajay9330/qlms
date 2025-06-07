import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectUserEmail,
  selectName,
  selectUserImageUrl,
  selectUserRole,
  selectIsProfileCompleted,
  updateUserProfile,
  profileCompleted,
  selectUserIsApproved, // <-- Make sure this selector exists in your authSlice
} from '../appstore/slices/authSlice';
import authService from '../services/authService';

// Lucide icons
import {
  User as UserIcon,
  Mail,
  BadgeCheck,
  UserCog,
  Pencil,
  Save,
  X,
  Image as ImageIcon,
  CheckCircle,
  AlertTriangle,
  ShieldCheck,
  ShieldX,
} from 'lucide-react';

export const UserProfile = () => {
  const dispatch = useDispatch();

  const userEmail = useSelector(selectUserEmail);
  const displayName = useSelector(selectName);
  const imageURL = useSelector(selectUserImageUrl);
  const role = useSelector(selectUserRole);
  const isProfileCompleted = useSelector(selectIsProfileCompleted);
  const isApproved = useSelector(selectUserIsApproved); // <-- Approval status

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
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4 bg-gradient-to-br from-base-300 to-base-100">
      <div className="bg-base-200 p-8 rounded-2xl shadow-2xl w-full max-w-lg border border-secondary/30">
        <h2 className="text-3xl font-bold text-center mb-6 flex items-center justify-center gap-2">
          <UserIcon className="w-8 h-8 text-primary" /> User Profile
        </h2>
        <div className="flex flex-col items-center mb-6">
          {imageURL && imageURL.trim() !== "" ? (
            <div className="avatar w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-secondary shadow-lg">
              <img
                src={imageURL}
                alt={displayName ? `${displayName}'s avatar` : 'User avatar'}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="avatar placeholder w-24 h-24 rounded-full bg-neutral text-neutral-content flex items-center justify-center text-4xl font-bold mb-4 border-4 border-secondary shadow-lg">
              <UserIcon className="w-10 h-10 mr-2" />
              <span>{initials}</span>
            </div>
          )}
          <div className="flex flex-col items-center gap-1">
            <span className="text-xl font-semibold flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-success" />
              {displayName || userEmail || "Guest User"}
            </span>
            <span className="text-sm text-gray-400 flex items-center gap-2">
              <Mail className="w-4 h-4" /> {userEmail}
            </span>
            <span className="text-sm text-gray-400 flex items-center gap-2 capitalize">
              <UserCog className="w-4 h-4" /> Role: {role || "N/A"}
            </span>
            {/* Approval Status */}
            <span className={`text-sm mt-2 flex items-center gap-2 ${isApproved ? 'text-success' : 'text-error'}`}>
              {isApproved ? (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span className="badge badge-success badge-outline">Approved</span>
                </>
              ) : (
                <>
                  <ShieldX className="w-4 h-4" />
                  <span className="badge badge-error badge-outline">Unapproved</span>
                </>
              )}
            </span>
            {/* Profile Completion Status */}
            <span className={`text-sm mt-2 flex items-center gap-2 ${isProfileCompleted ? 'text-success' : 'text-warning'}`}>
              {isProfileCompleted ? (
                <>
                  <CheckCircle className="w-4 h-4" /> Profile Status: Completed
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4" /> Profile Status: Incomplete
                </>
              )}
            </span>
          </div>
        </div>

        {error && <div className="text-error text-center mb-2">{error}</div>}

        {!editMode ? (
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setEditMode(true)}
              className="btn btn-primary flex items-center gap-2 w-full"
            >
              <Pencil className="w-5 h-5" /> Edit Profile
            </button>
          </div>
        ) : (
          <div className="form-control gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white flex items-center gap-2">
                  <UserIcon className="w-4 h-4" /> Display Name
                </span>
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
                <span className="label-text text-white flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" /> Image URL
                </span>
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
                className="btn btn-success flex-1 flex items-center gap-2"
                disabled={loading}
              >
                <Save className="w-5 h-5" /> {loading ? "Saving..." : "Save Changes"}
              </button>
              <button
                onClick={handleCancel}
                className="btn btn-ghost flex-1 flex items-center gap-2"
                disabled={loading}
              >
                <X className="w-5 h-5" /> Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
