import axiosInstance from '../api/axiosInstance';

export const managerService = {

    getMyTeams: async () => {
        const res = await axiosInstance.get('/api/manager/teams');
        return res.data.data;
    },

    getAllTeams: async () => {
        const res = await axiosInstance.get('/api/manager/teams/all');
        return res.data.data;
    },

    getTeamById: async (id) => {
        const res = await axiosInstance.get(`/api/manager/teams/${id}`);
        return res.data.data;
    },

    createTeam: async (data) => {
        const res = await axiosInstance.post('/api/manager/teams', data);
        return res.data.data;
    },

    updateTeam: async (id, data) => {
        const res = await axiosInstance.put(`/api/manager/teams/${id}`, data);
        return res.data.data;
    },

    deleteTeam: async (id) => {
        await axiosInstance.delete(`/api/manager/teams/${id}`);
    },

    addMember: async (teamId, devId) => {
        const res = await axiosInstance.post(
            `/api/manager/teams/${teamId}/members/${devId}`
        );
        return res.data.data;
    },

    removeMember: async (teamId, devId) => {
        const res = await axiosInstance.delete(
            `/api/manager/teams/${teamId}/members/${devId}`
        );
        return res.data.data;
    },

    getDevelopers: async () => {
        const res = await axiosInstance.get('/api/manager/developers');
        return res.data.data;
    },
};