import { NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../auth/useAuth';
import { getNavLinks, formatRole,getRoleIcon }    from '../utils/roleUtils'
import { getInitials }    from '../utils/formatUtils';

const Sidebar = () => {
    const { user, logoutUser } = useAuth();
    const navigate = useNavigate();

    const links = getNavLinks(user?.role);

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    return (
        <div className="sidebar">
            {/* ── Brand ───────────────────────────────────────────────── */}
            <div className="sidebar-brand">
                <i className="bi bi-lightning-charge-fill me-2"
                   style={{ color: '#a5b4fc' }} />
                Dev<span>Dashboard</span>
            </div>

            {/* ── Nav Links ───────────────────────────────────────────── */}
            <nav className="sidebar-nav">
                {links.map(link => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        end
                        className={({ isActive }) =>
                            `nav-link ${isActive ? 'active' : ''}`}>
                        <i className={`bi ${link.icon}`} />
                        {link.label}
                    </NavLink>
                ))}
            </nav>

            {/* ── Footer ──────────────────────────────────────────────── */}
            <div className="sidebar-footer">
                <div className="d-flex align-items-center gap-2 mb-3">
                    <div className="avatar-placeholder">
                        {getInitials(user?.fullName)}
                    </div>
                    <div>
                        <div style={{ color: '#fff', fontSize: 13,
                                      fontWeight: 600 }}>
                            {user?.fullName || 'User'}
                        </div>
                        <div style={{ color: 'rgba(255,255,255,0.5)',
                                      fontSize: 11 }}>
                            <i className={`bi ${getRoleIcon(user?.role)}
                               me-1`} />
                            {formatRole(user?.role)}
                        </div>
                    </div>
                </div>
                <button
                    className="btn btn-outline-light btn-sm w-100"
                    onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2" />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;