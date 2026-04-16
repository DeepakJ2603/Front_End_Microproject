import axiosInstance from '../api/axiosInstance';

export const authService = {

    login: async (email, password) => {
        const res = await axiosInstance.post('/api/auth/login',
            { email, password });
        return res.data.data;
    },

    getMe: async () => {
        const res = await axiosInstance.get('/api/auth/me');
        return res.data.data;
    },
};