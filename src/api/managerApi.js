import axiosInstance from './axiosInstance';

// ── Teams ─────────────────────────────────────────────────────────────────────
export const getMyTeams     = ()              =>
    axiosInstance.get('/api/manager/teams');

export const getAllTeams     = ()              =>
    axiosInstance.get('/api/manager/teams/all');

export const getTeamById    = (id)            =>
    axiosInstance.get(`/api/manager/teams/${id}`);

export const createTeam     = (data)          =>
    axiosInstance.post('/api/manager/teams', data);

export const updateTeam     = (id, data)      =>
    axiosInstance.put(`/api/manager/teams/${id}`, data);

export const deleteTeam     = (id)            =>
    axiosInstance.delete(`/api/manager/teams/${id}`);

// ── Members ───────────────────────────────────────────────────────────────────
export const addMember      = (teamId, devId) =>
    axiosInstance.post(`/api/manager/teams/${teamId}/members/${devId}`);

export const removeMember   = (teamId, devId) =>
    axiosInstance.delete(`/api/manager/teams/${teamId}/members/${devId}`);

// ── Developers list ───────────────────────────────────────────────────────────
export const getDevelopers  = ()              =>
    axiosInstance.get('/api/manager/developers');