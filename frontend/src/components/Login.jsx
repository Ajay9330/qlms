import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import {
    loginRequest,
    loginSuccess,
    loginFailure,
    selectAuthLoading,
    selectAuthErrorMessage,
    selectAuthSuccessMessage,
    selectAuthInfoMessage,
    setErrorMessage,
    clearMessages,
} from '../appstore/slices/authSlice';
import authService from '../services/authService';

const Login = () => {
    const dispatch = useDispatch();
    const isLoading = useSelector(selectAuthLoading);
    const errorMessage = useSelector(selectAuthErrorMessage);
    const successMessage = useSelector(selectAuthSuccessMessage);
    const infoMessage = useSelector(selectAuthInfoMessage);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        let timer;
        if (errorMessage || successMessage || infoMessage) {
            timer = setTimeout(() => {
                dispatch(clearMessages());
            }, 2000);
        }
        return () => clearTimeout(timer);
    }, [errorMessage, successMessage, infoMessage, dispatch]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        dispatch(loginRequest());

        if (!email || !password) {
            dispatch(setErrorMessage('Please enter both email and password.'));
            return;
        }

        try {
            const responseMessage = await authService.login(email, password);

            dispatch(loginSuccess({
                userEmail: email,
                name: "Logged In User",
                imageUrl: null,
                isProfileCompleted: false,
                role: "STUDENT",
                message: responseMessage
            }));
        } catch (err) {
            const message = err.message || 'Login failed. Please try again.';
            dispatch(loginFailure(message));
        }
    };

    return (
        <div className="flex items-center justify-center p-4">
            <div className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title text-4xl font-extrabold text-center mb-8 justify-center">
                        Welcome Back!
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
                    {infoMessage && (
                        <div role="alert" className="alert alert-info toast toast-end">
                            <span>{infoMessage}</span>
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
                                placeholder="Your password"
                                className="input input-bordered input-primary w-full"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading}
                            />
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
                                        Logging In...
                                    </>
                                ) : (
                                    'Login'
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="text-center mt-4">
                        <p>Don't have an account?{' '}
                            <Link to="/signup" className="link link-primary">Sign Up</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;