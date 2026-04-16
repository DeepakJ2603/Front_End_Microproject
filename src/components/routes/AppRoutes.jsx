import { Navigate, Route, Routes } from 'react-router-dom';
import useAuth from '../auth/useAuth';

import LoginPage from '../../pages/LoginPage';
import OAuth2CallbackPage from '../../pages/OAuth2CallbackPage';
import AdminDashboard from '../../pages/admin/AdminDashboard';
import DevelopersPage from '../../pages/admin/DevelopersPage';
import ManagersPage from '../../pages/admin/ManagersPage';
import DeveloperDashboard from '../../pages/developer/DeveloperDashboard';
import GitHubPage from '../../pages/developer/GitHubPage';
import MetricsPage from '../../pages/developer/MetricsPage';
import ManagerDashboard from '../../pages/manager/ManagerDashboard';
import TeamDetailPage from '../../pages/manager/TeamDetailPage';
import TeamsPage from '../../pages/manager/TeamsPage';
import LoadingSpinner from '../common/LoadingSpinner';
import ProtectedRoute from '../common/ProtectedRoute';

const AppRoutes = () => {
    const { loading } = useAuth();
    if (loading) return <LoadingSpinner fullscreen />;

    return (
        <Routes>
            <Route path="/"
                   element={<Navigate to="/login" replace />} />
            <Route path="/login"
                   element={<LoginPage />} />
            <Route path="/oauth2/callback"
                   element={<OAuth2CallbackPage />} />

            <Route path="/admin" element={
                <ProtectedRoute roles={['ROLE_SUPER_ADMIN']}>
                    <AdminDashboard />
                </ProtectedRoute>} />
            <Route path="/admin/managers" element={
                <ProtectedRoute roles={['ROLE_SUPER_ADMIN']}>
                    <ManagersPage />
                </ProtectedRoute>} />
            <Route path="/admin/developers" element={
                <ProtectedRoute roles={['ROLE_SUPER_ADMIN']}>
                    <DevelopersPage />
                </ProtectedRoute>} />

            <Route path="/manager" element={
                <ProtectedRoute roles={['ROLE_MANAGER','ROLE_SUPER_ADMIN']}>
                    <ManagerDashboard />
                </ProtectedRoute>} />
            <Route path="/manager/teams" element={
                <ProtectedRoute roles={['ROLE_MANAGER','ROLE_SUPER_ADMIN']}>
                    <TeamsPage />
                </ProtectedRoute>} />
            <Route path="/manager/teams/:id" element={
                <ProtectedRoute roles={['ROLE_MANAGER','ROLE_SUPER_ADMIN']}>
                    <TeamDetailPage />
                </ProtectedRoute>} />

            <Route path="/developer" element={
                <ProtectedRoute roles={['ROLE_DEVELOPER']}>
                    <DeveloperDashboard />
                </ProtectedRoute>} />
            <Route path="/developer/metrics" element={
                <ProtectedRoute roles={['ROLE_DEVELOPER']}>
                    <MetricsPage />
                </ProtectedRoute>} />
            <Route path="/developer/github" element={
                <ProtectedRoute roles={['ROLE_DEVELOPER']}>
                    <GitHubPage />
                </ProtectedRoute>} />

            <Route path="*"
                   element={<Navigate to="/login" replace />} />
        </Routes>
    );
};

export default AppRoutes;