// src/components/auth/PasswordReset.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router";
import authService from "../../services/authService";
import { Lock } from "lucide-react";

const PasswordReset = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    let t;
    if (errorMessage || successMessage) {
      t = setTimeout(() => {
        setErrorMessage(null);
        setSuccessMessage(null);
      }, 3000);
    }
    return () => clearTimeout(t);
  }, [errorMessage, successMessage]);

  const passwordsMatch = newPassword && newPassword === confirmPassword;
  const isPasswordLengthValid = newPassword.length >= 8;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setErrorMessage("Invalid or missing token.");
      return;
    }
    if (!isPasswordLengthValid) {
      setErrorMessage("Password must be at least 8 characters long.");
      return;
    }
    if (!passwordsMatch) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const msg = await authService.resetPassword(newPassword, token);
      setSuccessMessage(msg || "Password updated successfully.");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => {
        navigate("/"); // Change to "/dashboard" if that's your dashboard route
      }, 1500);
    } catch (err) {
      setErrorMessage(err.message || "Password reset failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex items-center justify-center p-4">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-4xl font-extrabold text-center mb-8 justify-center">
            Reset Password
          </h2>

          {/* alerts */}
          {errorMessage && (
            <div role="alert" className="alert alert-error mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-current h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M18.364 5.636l-12.728 12.728M5.636 5.636l12.728 12.728"
                />
              </svg>
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div role="alert" className="alert alert-success mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-current h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>{successMessage}</span>
            </div>
          )}

          {/* form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* new password */}
            <div className="form-control">
              <label className="label flex items-center gap-2">
                <Lock size={20} className="text-primary" />
                <span className="label-text text-lg">New Password</span>
              </label>
              <input
                type="password"
                placeholder="Enter new password"
                className="input input-bordered input-primary w-full"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                disabled={isLoading}
                required
              />
              {newPassword && !isPasswordLengthValid && (
                <p className="mt-1 text-sm text-error">
                  Password must be at least 8 characters long
                </p>
              )}
            </div>

            {/* confirm password */}
            <div className="form-control">
              <label className="label flex items-center gap-2">
                <Lock size={20} className="text-primary" />
                <span className="label-text text-lg">Confirm Password</span>
              </label>
              <input
                type="password"
                placeholder="Re-enter password"
                className="input input-bordered input-primary w-full"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isLoading}
                required
              />
              {confirmPassword && !passwordsMatch && (
                <p className="mt-1 text-sm text-error">
                  Passwords do not match
                </p>
              )}
            </div>

            {/* submit */}
            <button
              type="submit"
              className={`btn btn-primary w-full text-xl ${
                isLoading ? "loading" : ""
              }`}
              disabled={!passwordsMatch || !isPasswordLengthValid || isLoading}
            >
              {isLoading ? "Updating…" : "Update Password"}
            </button>
          </form>

          {/* link back */}
          <div className="text-center mt-4">
            <p>
              Remembered your password?{" "}
              <Link to="/login" className="link link-primary">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordReset;
