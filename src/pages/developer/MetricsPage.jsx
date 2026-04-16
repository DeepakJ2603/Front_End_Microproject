import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import Navbar from '../../components/common/Navbar';
import StatCard from '../../components/common/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import MetricCard from '../../components/developer/MetricCard';
import ProductivityChart from '../../components/developer/ProductivityChart';
import useMetrics from '../../hooks/useMetrics';
import api from '../../service/api';
import { formatScore } from '../../components/utils/formatUtils';

const MetricsPage = () => {
    const [view, setView] = useState('cards');
    const [syncing, setSyncing] = useState(false);

    const {
        metrics, total, average,
        loading, error,
        addMetric, removeMetric,
        latestScore, totalCommits, totalPRs, totalIssues
    } = useMetrics();


    const handleGitHubSync = async () => {
        try {
            setSyncing(true);
            let res=await api.post('/api/developer/github/sync');
            console.log(res);
            
            window.location.reload();
        } catch (e) {
            console.error(e);
        } finally {
            setSyncing(false);
        }
    };

    return (
        <div className="main-layout">
            <Sidebar />
            <Navbar title="Productivity Metrics" />

            <div className="main-content">
                <div className="page-header d-flex justify-content-between align-items-center">
                    <div>
                        <h2>Productivity Metrics</h2>
                        <p>Automatically calculated from GitHub activity</p>
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={handleGitHubSync}
                        disabled={syncing}
                    >
                        <i className="bi bi-arrow-repeat me-2" />
                        {syncing ? 'Syncing…' : 'Sync from GitHub'}
                    </button>
                </div>

                {error && <ErrorMessage message={error} />}
                {loading ? <LoadingSpinner /> : (
                    <>
                        <div className="row g-4 mb-4">
                            <div className="col-sm-6 col-xl-3">
                                <StatCard
                                    label="Total Score"
                                    value={formatScore(total)}
                                    icon="bi-trophy"
                                    variant="primary"
                                />
                            </div>
                            <div className="col-sm-6 col-xl-3">
                                <StatCard
                                    label="Average Score"
                                    value={formatScore(average)}
                                    icon="bi-graph-up"
                                    variant="success"
                                />
                            </div>
                            <div className="col-sm-6 col-xl-3">
                                <StatCard
                                    label="Total Records"
                                    value={metrics.length}
                                    icon="bi-calendar-check"
                                    variant="info"
                                />
                            </div>
                            <div className="col-sm-6 col-xl-3">
                                <StatCard
                                    label="Latest Score"
                                    value={formatScore(latestScore)}
                                    icon="bi-star"
                                    variant="warning"
                                />
                            </div>
                        </div>
                        <div className="row g-4 mb-4">
                            <SummaryCard
                                value={totalCommits}
                                label="Total Commits"
                                icon="bi-git"
                                color="primary"
                            />
                            <SummaryCard
                                value={totalPRs}
                                label="Total PRs"
                                icon="bi-arrow-left-right"
                                color="success"
                            />
                            <SummaryCard
                                value={totalIssues}
                                label="Total Issues"
                                icon="bi-exclamation-circle"
                                color="warning"
                            />
                        </div>

                        <div className="mb-4">
                            <ProductivityChart metrics={metrics} />
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h6 className="fw-bold mb-0">
                                All Records ({metrics.length})
                            </h6>
                            <div className="btn-group btn-group-sm">
                                <button
                                    className={`btn ${view === 'cards'
                                        ? 'btn-primary'
                                        : 'btn-outline-primary'}`}
                                    onClick={() => setView('cards')}>
                                    <i className="bi bi-grid" />
                                </button>
                                <button
                                    className={`btn ${view === 'table'
                                        ? 'btn-primary'
                                        : 'btn-outline-primary'}`}
                                    onClick={() => setView('table')}>
                                    <i className="bi bi-list-ul" />
                                </button>
                            </div>
                        </div>

                        {view === 'cards' && (
                            <div className="row g-4">
                                {metrics.map(m => (
                                    <div key={m.id} className="col-sm-6 col-xl-4">
                                        <MetricCard metric={m} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

const SummaryCard = ({ value, label, icon, color }) => (
    <div className="col-sm-4">
        <div className="card text-center">
            <div className="card-body py-3">
                <i className={`bi ${icon} fs-3 text-${color} mb-2 d-block`} />
                <div className="fw-bold fs-4">{value}</div>
                <small className="text-muted">{label}</small>
            </div>
        </div>
    </div>
);

export default MetricsPage;
