import { useState } from 'react';

const MetricForm = ({ onSave, onClose, saving, error }) => {

    const [form, setForm] = useState({
        commitsCount: '',
        prsCount:     '',
        issuesCount:  '',
        metricDate:   ''
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({
            commitsCount: parseInt(form.commitsCount),
            prsCount:     parseInt(form.prsCount),
            issuesCount:  parseInt(form.issuesCount),
            metricDate:   form.metricDate || null
        });
    };

    const preview = (
        (parseInt(form.commitsCount) || 0) * 0.4 +
        (parseInt(form.prsCount)     || 0) * 0.3 +
        (parseInt(form.issuesCount)  || 0) * 0.3
    ).toFixed(1);

    return (
        <div className="modal show d-block"
             style={{ background: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                        <h5 className="modal-title d-flex
                                       align-items-center gap-2">
                            <i className="bi bi-bar-chart-line text-primary" />
                            Log Productivity Metric
                        </h5>
                        <button className="btn-close" onClick={onClose} />
                    </div>

                    {error && (
                        <div className="mx-3 mt-3 alert alert-danger
                                        py-2 d-flex align-items-center gap-2"
                             style={{ fontSize: 13 }}>
                            <i className="bi bi-exclamation-circle" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">

                            <div className="mb-3">
                                <label className="form-label">
                                    Date
                                    <small className="text-muted ms-2">
                                        (defaults to today)
                                    </small>
                                </label>
                                <div className="input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-calendar3" />
                                    </span>
                                    <input
                                        type="date"
                                        name="metricDate"
                                        className="form-control"
                                        value={form.metricDate}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="row g-3 mb-3">
                                <div className="col-4">
                                    <label className="form-label">
                                        <i className="bi bi-git
                                           me-1 text-primary" />
                                        Commits <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        name="commitsCount"
                                        min="0"
                                        className="form-control"
                                        placeholder="0"
                                        value={form.commitsCount}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="col-4">
                                    <label className="form-label">
                                        <i className="bi bi-arrow-left-right
                                           me-1 text-success" />
                                        PRs <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        name="prsCount"
                                        min="0"
                                        className="form-control"
                                        placeholder="0"
                                        value={form.prsCount}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="col-4">
                                    <label className="form-label">
                                        <i className="bi bi-exclamation-circle
                                           me-1 text-warning" />
                                        Issues <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        name="issuesCount"
                                        min="0"
                                        className="form-control"
                                        placeholder="0"
                                        value={form.issuesCount}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="p-3 rounded"
                                 style={{ background: '#f8fafc',
                                          border: '1px solid #e2e8f0' }}>
                                <div className="d-flex justify-content-between
                                                align-items-center mb-2">
                                    <small className="text-muted fw-600">
                                        Estimated Score
                                    </small>
                                    <span className={`badge fs-6 px-3 ${
                                        parseFloat(preview) >= 15
                                            ? 'bg-success'
                                            : parseFloat(preview) >= 8
                                                ? 'bg-warning text-dark'
                                                : 'bg-secondary'
                                    }`}>
                                        {preview}
                                    </span>
                                </div>
                                <div className="progress mb-2"
                                     style={{ height: 8 }}>
                                    <div
                                        className={`progress-bar ${
                                            parseFloat(preview) >= 15
                                                ? 'bg-success'
                                                : parseFloat(preview) >= 8
                                                    ? 'bg-warning'
                                                    : 'bg-secondary'
                                        }`}
                                        style={{
                                            width: `${Math.min(
                                                parseFloat(preview), 30
                                            ) / 30 * 100}%`,
                                            transition: 'width 0.3s ease'
                                        }}
                                    />
                                </div>
                                <small className="text-muted"
                                       style={{ fontSize: 11 }}>
                                    Formula: (Commits × 0.4) + (PRs × 0.3) + (Issues × 0.3)
                                </small>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={onClose}
                                disabled={saving}>
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={saving}>
                                {saving
                                    ? <>
                                        <span className="spinner-border
                                              spinner-border-sm me-2" />
                                        Saving...
                                      </>
                                    : <>
                                        <i className="bi bi-check-lg me-2" />
                                        Save Metric
                                      </>
                                }
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MetricForm;