import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import Navbar from '../../components/common/Navbar';
import StatCard from '../../components/common/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import useAuth from '../../components/auth/useAuth';
import {
    getMetrics, getTotalScore, getAverageScore
} from '../../api/developerApi';

const DeveloperDashboard = () => {
    const { user } = useAuth();
    const [metrics, setMetrics] = useState([]);
    const [total, setTotal] = useState(0);
    const [average, setAverage] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([getMetrics(), getTotalScore(), getAverageScore()])
            .then(([m, t, a]) => {
                setMetrics(m.data.data || []);
                setTotal(t.data.data || 0);
                setAverage(a.data.data || 0);
            })
            .finally(() => setLoading(false));
    }, []);

    const latest = metrics[0];

    return (
        <div className="main-layout">
            <Sidebar />
            <Navbar title="Developer Dashboard" />
            <div className="main-content">

                <div className="page-header">
                    <h2>Welcome, {user?.fullName} 👋</h2>
                    <p>Track your productivity and GitHub activity.</p>
                </div>

                {loading ? <LoadingSpinner /> : (
                    <>
                        <div className="row g-4 mb-4">
                            <div className="col-sm-6 col-xl-3">
                                <StatCard label="Total Score"
                                    value={parseFloat(total).toFixed(1)}
                                    icon="bi-trophy"
                                    variant="primary" />
                            </div>
                            <div className="col-sm-6 col-xl-3">
                                <StatCard label="Average Score"
                                    value={parseFloat(average).toFixed(1)}
                                    icon="bi-graph-up"
                                    variant="success" />
                            </div>
                            <div className="col-sm-6 col-xl-3">
                                <StatCard label="Total Records"
                                    value={metrics.length}
                                    icon="bi-calendar-check"
                                    variant="info" />
                            </div>
                            <div className="col-sm-6 col-xl-3">
                                <StatCard
                                    label="Latest Commits"
                                    value={latest?.commitsCount || 0}
                                    icon="bi-git"
                                    variant="warning" />
                            </div>
                        </div>

                        <div className="card">
                            <div className="card-header">
                                <i className="bi bi-bar-chart
                                   me-2 text-primary" />
                                Recent Metrics
                            </div>
                            <div className="card-body p-0">
                                <table className="table mb-0">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Commits</th>
                                            <th>PRs</th>
                                            <th>Issues</th>
                                            <th>Score</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {metrics.slice(0, 7).map(m => (
                                            <tr key={m.id}>
                                                <td>{m.metricDate}</td>
                                                <td>
                                                    <span className="badge
                                                          bg-primary">
                                                        {m.commitsCount}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className="badge
                                                          bg-success">
                                                        {m.prsCount}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className="badge
                                                          bg-warning
                                                          text-dark">
                                                        {m.issuesCount}
                                                    </span>
                                                </td>
                                                <td>
                                                    <strong className="text-success">
                                                        {parseFloat(
                                                            m.productivityScore
                                                        ).toFixed(1)}
                                                    </strong>
                                                </td>
                                            </tr>
                                        ))}
                                        {metrics.length === 0 && (
                                            <tr>
                                                <td colSpan="5"
                                                    className="text-center
                                                               text-muted py-5">
                                                    No metrics yet. Add one!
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

export default DeveloperDashboard;