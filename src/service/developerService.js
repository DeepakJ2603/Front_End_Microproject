import axiosInstance from '../api/axiosInstance';

export const developerService = {

    getMetrics: async () => {
        const res = await axiosInstance.get('/api/developer/metrics');
        return res.data.data;
    },

    saveMetric: async (data) => {
        const res = await axiosInstance.post('/api/developer/metrics', data);
        return res.data.data;
    },
    deleteMetric: async (id) => {
        await axiosInstance.delete(`/api/developer/metrics/${id}`);
    },

    getTotalScore: async () => {
        const res = await axiosInstance.get('/api/developer/metrics/score');
        return res.data.data;
    },

    getAverageScore: async () => {
        const res = await axiosInstance.get('/api/developer/metrics/average');
        return res.data.data;
    },

    getGitHubProfile: async () => {
        const res = await axiosInstance.get('/api/developer/github/profile');
        return res.data.data;
    },

    getGitHubRepos: async () => {
        const res = await axiosInstance.get('/api/developer/github/repos');
        return res.data.data;
    },

    getGitHubEvents: async () => {
        const res = await axiosInstance.get('/api/developer/github/events');
        return res.data.data;
    },
};