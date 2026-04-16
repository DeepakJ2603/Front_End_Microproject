const MetricCard = ({ metric, onDelete }) => {
    const score = parseFloat(metric.productivityScore || 0);

    const getScoreColor = (s) => {
        if (s >= 15) return 'success';
        if (s >= 8)  return 'warning';
        return 'danger';
    };

    const getScoreLabel = (s) => {
        if (s >= 15) return 'Excellent';
        if (s >= 8)  return 'Good';
        return 'Low';
    };

    return (
        <div className="card h-100">
            <div className="card-body">
                <div className="d-flex justify-content-between
                                align-items-start mb-3">
                    <div>
                        <div className="fw-bold" style={{ fontSize: 15 }}>
                            <i className="bi bi-calendar3
                               me-2 text-primary" />
                            {metric.metricDate}
                        </div>
                    </div>
                    <div className="text-end">
                        <div className={`badge bg-${getScoreColor(score)}
                                         fs-6 px-3 py-2`}>
                            {score.toFixed(1)}
                        </div>
                        <div style={{ fontSize: 10, color: '#94a3b8',
                                      marginTop: 2 }}>
                            {getScoreLabel(score)}
                        </div>
                    </div>
                </div>

                <div className="row g-2 mb-3">
                    <div className="col-4">
                        <div className="p-2 rounded text-center"
                             style={{ background: '#eff6ff' }}>
                            <div className="fw-bold text-primary fs-5">
                                {metric.commitsCount}
                            </div>
                            <small className="text-muted">
                                <i className="bi bi-git me-1" />
                                Commits
                            </small>
                        </div>
                    </div>
                    <div className="col-4">
                        <div className="p-2 rounded text-center"
                             style={{ background: '#f0fdf4' }}>
                            <div className="fw-bold text-success fs-5">
                                {metric.prsCount}
                            </div>
                            <small className="text-muted">
                                <i className="bi bi-arrow-left-right me-1" />
                                PRs
                            </small>
                        </div>
                    </div>
                    <div className="col-4">
                        <div className="p-2 rounded text-center"
                             style={{ background: '#fffbeb' }}>
                            <div className="fw-bold text-warning fs-5">
                                {metric.issuesCount}
                            </div>
                            <small className="text-muted">
                                <i className="bi bi-exclamation-circle me-1" />
                                Issues
                            </small>
                        </div>
                    </div>
                </div>

                <div className="mb-3">
                    <div className="d-flex justify-content-between mb-1">
                        <small className="text-muted">Productivity Score</small>
                        <small className={`text-${getScoreColor(score)}`}>
                            {score.toFixed(1)}
                        </small>
                    </div>
                    <div className="progress" style={{ height: 6 }}>
                        <div
                            className={`progress-bar bg-${getScoreColor(score)}`}
                            style={{ width: `${Math.min(score, 30) / 30 * 100}%`,
                                     transition: 'width 0.5s ease' }}
                        />
                    </div>
                </div>
                <button
                    className="btn btn-sm btn-outline-danger w-100"
                    onClick={() => onDelete(metric.id)}>
                    <i className="bi bi-trash me-2" />
                    Delete
                </button>
            </div>
        </div>
    );
};

export default MetricCard;