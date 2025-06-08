import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import authService from '../../services/authService';

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('STUDENT');

    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);

    useEffect(() => {
        let timer;
        if (errorMessage || successMessage) {
            timer = setTimeout(() => {
                setErrorMessage(null);
                setSuccessMessage(null);
            }, 2000);
        }
        return () => clearTimeout(timer);
    }, [errorMessage, successMessage]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsLoading(true);
        setErrorMessage(null);
        setSuccessMessage(null);

        if (!email || !password) {
            setErrorMessage('Please enter both email and password.');
            setIsLoading(false);
            return;
        }

        if (password.length < 6) {
            setErrorMessage('Password must be at least 6 characters long.');
            setIsLoading(false);
            return;
        }

        try {
            const responseMessage = await authService.signup(email, password, role);
            setSuccessMessage(responseMessage);
            setEmail('');
            setPassword('');
            setRole('STUDENT');
        } catch (err) {
            const message = err.message || 'Signup failed. Please try again.';
            setErrorMessage(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center p-4">
            <div className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title text-4xl font-extrabold text-center mb-8 justify-center">
                        Join Us Today!
                    </h2>

                    {errorMessage && (
                        <div role="alert" className="alert alert-error toast toast-end">
                            <span>{errorMessage}</span>
                        </div>
                    )}
                    {successMessage && (
                        <div role="alert" className="alert alert-success toast toast-end">
                            <span>{successMessage}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text text-lg">Email</span>
                            </label>
                            <input
                                type="email"
                                placeholder="Your email"
                                className="input input-bordered input-primary w-full"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text text-lg">Password</span>
                            </label>
                            <input
                                type="password"
                                placeholder="Create a password"
                                className="input input-bordered input-primary w-full"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text text-lg">Role</span>
                            </label>
                            <select
                                className="select select-bordered select-primary w-full"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                disabled={isLoading}
                            >
                                <option value="STUDENT">Student</option>
                                <option value="TEACHER">Teacher</option>
                            </select>
                        </div>

                        <div className="form-control mt-6">
                            <button
                                type="submit"
                                className="btn btn-primary w-full text-xl"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <span className="loading loading-spinner"></span>
                                        Signing Up...
                                    </>
                                ) : (
                                    'Sign Up'
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="text-center mt-4">
                        <p>Already have an account?{' '}
                            <Link to="/login" className="link link-primary">Login</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;