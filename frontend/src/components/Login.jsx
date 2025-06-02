<<<<<<< HEAD
import React, { useState } from 'react';
=======
import React, { useState, useEffect } from 'react';
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
import { useDispatch, useSelector } from 'react-redux';
import {
    loginRequest,
    loginSuccess,
    loginFailure,
    selectAuthLoading,
<<<<<<< HEAD
    selectAuthError,
=======
    selectAuthErrorMessage,
    selectAuthSuccessMessage,
    selectAuthInfoMessage,
    setErrorMessage,
    clearMessages,
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
} from '../appstore/slices/authSlice';
import authService from '../services/authService';

const Login = () => {
    const dispatch = useDispatch();
    const isLoading = useSelector(selectAuthLoading);
<<<<<<< HEAD
    const reduxError = useSelector(selectAuthError);

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [localValidationError, setLocalValidationError] = useState('');
=======
    const errorMessage = useSelector(selectAuthErrorMessage);
    const successMessage = useSelector(selectAuthSuccessMessage);
    const infoMessage = useSelector(selectAuthInfoMessage);

    const [username, setUsername] = useState('');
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
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0

    const handleSubmit = async (e) => {
        e.preventDefault();

<<<<<<< HEAD
        setLocalValidationError('');
        dispatch(loginRequest());

        if (!username || !password) {
            setLocalValidationError('Please enter both username and password.');
            dispatch(loginFailure(null));
=======
        dispatch(loginRequest());

        if (!username || !password) {
            dispatch(setErrorMessage('Please enter both username and password.'));
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
            return;
        }

        try {
            const response = await authService.login(username, password);
            localStorage.setItem('authToken', response.token);
<<<<<<< HEAD
            dispatch(loginSuccess(response));
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message || 'Login failed. Please try again.';
            dispatch(loginFailure(errorMessage));
=======
            dispatch(loginSuccess({
                userEmail: response.email,
                name: response.displayName,
                imageUrl: response.imageUrl,
                isProfileCompleted: response.isProfileCompleted,
                role: response.role,
                message: "Logged in successfully!"
            }));
        } catch (err) {
            const message = err.response?.data?.message || err.message || 'Login failed. Please try again.';
            dispatch(loginFailure(message));
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
        }
    };

    return (
<<<<<<< HEAD
        <div className=" flex items-center justify-center  p-4">
=======
        <div className=" flex items-center justify-center p-4">
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
            <div className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title text-4xl font-extrabold text-center mb-8 justify-center">
                        Welcome Back!
                    </h2>

<<<<<<< HEAD
                    {(localValidationError || reduxError) && (
                        <div role="alert" className="alert alert-error toast toast-end">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span>{localValidationError || reduxError}</span>
=======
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
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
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
<<<<<<< HEAD


=======
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
                </div>
            </div>
        </div>
    );
};

export default Login;