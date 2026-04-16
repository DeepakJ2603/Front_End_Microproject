import axiosInstance from './axiosInstance';

// ── Managers ──────────────────────────────────────────────────────────────────
export const getManagers    = ()           =>
    axiosInstance.get('/api/admin/managers');

export const createManager  = (data)       =>
    axiosInstance.post('/api/admin/managers', data);

export const updateManager  = (id, data)   =>
    axiosInstance.put(`/api/admin/managers/${id}`, data);

export const deleteManager  = (id)         =>
    axiosInstance.delete(`/api/admin/managers/${id}`);

// ── Developers ────────────────────────────────────────────────────────────────
export const getDevelopers  = ()           =>
    axiosInstance.get('/api/admin/developers');

export const deleteDeveloper = (id)        =>
    axiosInstance.delete(`/api/admin/developers/${id}`);