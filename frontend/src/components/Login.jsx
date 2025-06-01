import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    loginRequest,
    loginSuccess,
    loginFailure,
    selectAuthLoading,
    selectAuthError,
} from '../appstore/slices/authSlice';
import authService from '../services/authService';

const Login = () => {
    const dispatch = useDispatch();
    const isLoading = useSelector(selectAuthLoading);
    const reduxError = useSelector(selectAuthError);

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [localValidationError, setLocalValidationError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLocalValidationError('');
        dispatch(loginRequest());

        if (!username || !password) {
            setLocalValidationError('Please enter both username and password.');
            dispatch(loginFailure(null));
            return;
        }

        try {
            const response = await authService.login(username, password);
            localStorage.setItem('authToken', response.token);
            dispatch(loginSuccess(response));
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message || 'Login failed. Please try again.';
            dispatch(loginFailure(errorMessage));
        }
    };

    return (
        <div className=" flex items-center justify-center  p-4">
            <div className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title text-4xl font-extrabold text-center mb-8 justify-center">
                        Welcome Back!
                    </h2>

                    {(localValidationError || reduxError) && (
                        <div role="alert" className="alert alert-error toast toast-end">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span>{localValidationError || reduxError}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text text-lg">Username</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Your username"
                                className="input input-bordered input-primary w-full"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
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


                </div>
            </div>
        </div>
    );
};

export default Login;