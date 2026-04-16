import axiosInstance from './axiosInstance';

export const login = (email, password) =>
    axiosInstance.post('/api/auth/login', { email, password });

export const getMe = () =>
    axiosInstance.get('/api/auth/me');