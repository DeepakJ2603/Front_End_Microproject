import useAuth from '../auth/useAuth'

const Navbar = ({ title }) => {
    const { user } = useAuth();

    return (
        <div className="main-navbar">
            <h5 className="mb-0 fw-600" style={{ fontSize: 16, fontWeight: 600 }}>
                {title}
            </h5>
            <div className="d-flex align-items-center gap-3">
                {user?.avatarUrl
                    ? <img src={user.avatarUrl}
                           alt="avatar" className="avatar" />
                    : <div className="avatar-placeholder">
                          {user?.fullName?.charAt(0)?.toUpperCase() || 'U'}
                      </div>
                }
                <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>
                        {user?.fullName}
                    </div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>
                        {user?.email}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;