import { useEffect, useState } from 'react';
import Sidebar        from '../../components/common/Sidebar';
import Navbar         from '../../components/common/Navbar';
import StatCard       from '../../components/common/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useNavigate } from 'react-router-dom';
import { getMyTeams }  from '../../api/managerApi';
import useAuth         from '../../components/auth/useAuth';

const ManagerDashboard = () => {
    const [teams,   setTeams]   = useState([]);
    const [loading, setLoading] = useState(true);
    const { user }  = useAuth();
    const navigate  = useNavigate();

    useEffect(() => {
        getMyTeams()
            .then(r => setTeams(r.data.data))
            .finally(() => setLoading(false));
    }, []);

    const totalMembers = teams.reduce((acc, t) =>
        acc + (t.members?.length || 0), 0);
    const totalScore   = teams.reduce((acc, t) =>
        acc + (parseFloat(t.totalProductivityScore) || 0), 0);

    return (
        <div className="main-layout">
            <Sidebar />
            <Navbar title="Manager Dashboard" />
            <div className="main-content">

                <div className="page-header">
                    <h2>Welcome, {user?.fullName} 👋</h2>
                    <p>Manage your teams and track developer productivity.</p>
                </div>

                {loading ? <LoadingSpinner /> : (
                    <>
                        <div className="row g-4 mb-4">
                            <div className="col-sm-6 col-xl-3">
                                <StatCard label="My Teams"
                                          value={teams.length}
                                          icon="bi-diagram-3"
                                          variant="primary" />
                            </div>
                            <div className="col-sm-6 col-xl-3">
                                <StatCard label="Total Members"
                                          value={totalMembers}
                                          icon="bi-people"
                                          variant="success" />
                            </div>
                            <div className="col-sm-6 col-xl-3">
                                <StatCard label="Total Score"
                                          value={totalScore.toFixed(1)}
                                          icon="bi-graph-up"
                                          variant="info" />
                            </div>
                            <div className="col-sm-6 col-xl-3">
                                <StatCard label="Avg Score/Team"
                                          value={teams.length
                                            ? (totalScore/teams.length).toFixed(1)
                                            : '0'}
                                          icon="bi-bar-chart"
                                          variant="warning" />
                            </div>
                        </div>

                        <div className="card">
                            <div className="card-header d-flex
                                            justify-content-between
                                            align-items-center">
                                <span>
                                    <i className="bi bi-diagram-3
                                       me-2 text-primary" />
                                    My Teams
                                </span>
                                <button
                                    className="btn btn-sm btn-primary"
                                    onClick={() =>
                                        navigate('/manager/teams')}>
                                    View All
                                </button>
                            </div>
                            <div className="card-body p-0">
                                <table className="table mb-0">
                                    <thead>
                                        <tr>
                                            <th>Team</th>
                                            <th>Members</th>
                                            <th>Productivity Score</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {teams.slice(0, 5).map(t => (
                                            <tr key={t.id}>
                                                <td className="fw-500">
                                                    {t.name}
                                                </td>
                                                <td>
                                                    <span className="badge
                                                          bg-primary">
                                                        {t.members?.length || 0}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div className="d-flex
                                                         align-items-center
                                                         gap-2">
                                                        <div className="progress
                                                             flex-grow-1"
                                                             style={{height:6}}>
                                                            <div
                                                                className="progress-bar
                                                                bg-success"
                                                                style={{width:`${Math.min(parseFloat(t.totalProductivityScore)||0, 100)}%`}}
                                                            />
                                                        </div>
                                                        <small>
                                                            {parseFloat(t.totalProductivityScore||0).toFixed(1)}
                                                        </small>
                                                    </div>
                                                </td>
                                                <td>
                                                    <button
                                                        className="btn btn-sm
                                                                   btn-outline-primary"
                                                        onClick={() =>
                                                            navigate(`/manager/teams/${t.id}`)}>
                                                        View
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {teams.length === 0 && (
                                            <tr>
                                                <td colSpan="4"
                                                    className="text-center
                                                               text-muted py-5">
                                                    No teams yet. Create one!
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ManagerDashboard;