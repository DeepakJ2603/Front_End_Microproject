
export const formatRole = (role) => {
    const map = {
        ROLE_SUPER_ADMIN: 'Super Admin',
        ROLE_MANAGER:     'Manager',
        ROLE_DEVELOPER:   'Developer'
    };
    return map[role] || role || 'Unknown';
};

export const getRoleCssClass = (role) => {
    const map = {
        ROLE_SUPER_ADMIN: 'super-admin',
        ROLE_MANAGER:     'manager',
        ROLE_DEVELOPER:   'developer'
    };
    return map[role] || 'secondary';
};

export const getRoleBadgeVariant = (role) => {
    const map = {
        ROLE_SUPER_ADMIN: 'primary',
        ROLE_MANAGER:     'info',
        ROLE_DEVELOPER:   'success'
    };
    return map[role] || 'secondary';
};

export const getRoleIcon = (role) => {
    const map = {
        ROLE_SUPER_ADMIN: 'bi-shield-lock-fill',
        ROLE_MANAGER:     'bi-person-badge-fill',
        ROLE_DEVELOPER:   'bi-code-slash'
    };
    return map[role] || 'bi-person';
};


export const isSuperAdmin = (user) =>
    user?.role === 'ROLE_SUPER_ADMIN';

export const isManager = (user) =>
    user?.role === 'ROLE_MANAGER';

export const isDeveloper = (user) =>
    user?.role === 'ROLE_DEVELOPER';


export const hasRole = (user, roles = []) =>
    roles.includes(user?.role);

export const isAdminOrManager = (user) =>
    hasRole(user, ['ROLE_SUPER_ADMIN', 'ROLE_MANAGER']);

export const getDefaultRoute = (role) => {
    const map = {
        ROLE_SUPER_ADMIN: '/admin',
        ROLE_MANAGER:     '/manager',
        ROLE_DEVELOPER:   '/developer'
    };
    return map[role] || '/login';
};

export const getNavLinks = (role) => {
    const links = {
        ROLE_SUPER_ADMIN: [
            { to: '/admin',
              icon: 'bi-speedometer2',
              label: 'Dashboard' },
            { to: '/admin/managers',
              icon: 'bi-people-fill',
              label: 'Managers' },
            { to: '/admin/developers',
              icon: 'bi-code-slash',
              label: 'Developers' }
        ],
        ROLE_MANAGER: [
            { to: '/manager',
              icon: 'bi-speedometer2',
              label: 'Dashboard' },
            { to: '/manager/teams',
              icon: 'bi-diagram-3',
              label: 'Teams' }
        ],
        ROLE_DEVELOPER: [
            { to: '/developer',
              icon: 'bi-speedometer2',
              label: 'Dashboard' },
            { to: '/developer/metrics',
              icon: 'bi-bar-chart',
              label: 'Metrics' },
            { to: '/developer/github',
              icon: 'bi-github',
              label: 'GitHub' }
        ]
    };
    return links[role] || [];
};