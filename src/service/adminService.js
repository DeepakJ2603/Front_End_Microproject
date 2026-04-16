import axiosInstance from '../api/axiosInstance';

export const adminService = {

    getManagers: async () => {
        const res = await axiosInstance.get('/api/admin/managers');
        return res.data.data;
    },

    getManagerById: async (id) => {
        const res = await axiosInstance.get(`/api/admin/managers/${id}`);
        return res.data.data;
    },

    createManager: async (data) => {
        const res = await axiosInstance.post('/api/admin/managers', data);
        return res.data.data;
    },

    updateManager: async (id, data) => {
        const res = await axiosInstance.put(`/api/admin/managers/${id}`, data);
        return res.data.data;
    },

    deleteManager: async (id) => {
        await axiosInstance.delete(`/api/admin/managers/${id}`);
    },


    getDevelopers: async () => {
        const res = await axiosInstance.get('/api/admin/developers');
        return res.data.data;
    },

    getDeveloperById: async (id) => {
        const res = await axiosInstance.get(`/api/admin/developers/${id}`);
        return res.data.data;
    },

    deleteDeveloper: async (id) => {
        await axiosInstance.delete(`/api/admin/developers/${id}`);
    },
};