import { useEffect, useState } from 'react';
import Sidebar       from '../../components/common/Sidebar';
import Navbar        from '../../components/common/Navbar';
import StatCard      from '../../components/common/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getManagers, getDevelopers } from '../../api/adminApi';

const AdminDashboard = () => {
    const [managers,   setManagers]   = useState([]);
    const [developers, setDevelopers] = useState([]);
    const [loading,    setLoading]    = useState(true);

    useEffect(() => {
        Promise.all([getManagers(), getDevelopers()])
            .then(([m, d]) => {
                setManagers(m.data.data);
                setDevelopers(d.data.data);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="main-layout">
            <Sidebar />
            <Navbar title="Admin Dashboard" />
            <div className="main-content">

                <div className="page-header">
                    <h2>Welcome back 👋</h2>
                    <p>Here's what's happening on your platform today.</p>
                </div>

                {loading ? <LoadingSpinner /> : (
                    <div className="row g-4 mb-4">
                        <div className="col-sm-6 col-xl-3">
                            <StatCard
                                label="Total Managers"
                                value={managers.length}
                                icon="bi-people-fill"
                                variant="primary" />
                        </div>
                        <div className="col-sm-6 col-xl-3">
                            <StatCard
                                label="Total Developers"
                                value={developers.length}
                                icon="bi-code-slash"
                                variant="success" />
                        </div>
                        <div className="col-sm-6 col-xl-3">
                            <StatCard
                                label="Active Teams"
                                value="—"
                                icon="bi-diagram-3"
                                variant="info" />
                        </div>
                        <div className="col-sm-6 col-xl-3">
                            <StatCard
                                label="Platform Users"
                                value={managers.length + developers.length + 1}
                                icon="bi-person-check"
                                variant="warning" />
                        </div>
                    </div>
                )}

                <div className="card">
                    <div className="card-header d-flex justify-content-between
                                    align-items-center">
                        <span>
                            <i className="bi bi-people me-2 text-primary" />
                            Recent Managers
                        </span>
                    </div>
                    <div className="card-body p-0">
                        <table className="table mb-0">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                </tr>
                            </thead>
                            <tbody>
                                {managers.slice(0,5).map((m, i) => (
                                    <tr key={m.id}>
                                        <td>{i + 1}</td>
                                        <td>
                                            <div className="d-flex
                                                 align-items-center gap-2">
                                                <div className="avatar-placeholder"
                                                     style={{ width:28,
                                                              height:28,
                                                              fontSize:12 }}>
                                                    {m.fullName?.charAt(0)}
                                                </div>
                                                {m.fullName}
                                            </div>
                                        </td>
                                        <td className="text-muted">
                                            {m.email}
                                        </td>
                                        <td>
                                            <span className="role-badge manager">
                                                Manager
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {managers.length === 0 && (
                                    <tr>
                                        <td colSpan="4"
                                            className="text-center
                                                       text-muted py-4">
                                            No managers yet
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;