import axiosInstance from './axiosInstance';

// ── Metrics ───────────────────────────────────────────────────────────────────
export const getMetrics     = ()       =>
    axiosInstance.get('/api/developer/metrics');

export const saveMetric     = (data)   =>
    axiosInstance.post('/api/developer/metrics', data);

export const deleteMetric   = (id)     =>
    axiosInstance.delete(`/api/developer/metrics/${id}`);

export const getTotalScore  = ()       =>
    axiosInstance.get('/api/developer/metrics/score');

export const getAverageScore = ()      =>
    axiosInstance.get('/api/developer/metrics/average');

// ── GitHub ────────────────────────────────────────────────────────────────────
export const getGitHubProfile = ()     =>
    axiosInstance.get('/api/developer/github/profile');

export const getGitHubRepos   = ()     =>
    axiosInstance.get('/api/developer/github/repos');

export const getGitHubEvents  = ()     =>
    axiosInstance.get('/api/developer/github/events');