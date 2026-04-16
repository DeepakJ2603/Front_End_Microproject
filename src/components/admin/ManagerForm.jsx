import { useState, useEffect } from 'react';

const ManagerForm = ({ editing, onSave, onClose, saving, error }) => {

    const [form, setForm] = useState({
        fullName: '', email: '', password: ''
    });

    // ── Pre-fill form when editing ────────────────────────────────────────────
    useEffect(() => {
        if (editing) {
            setForm({
                fullName: editing.fullName || '',
                email:    editing.email    || '',
                password: ''
            });
        } else {
            setForm({ fullName: '', email: '', password: '' });
        }
    }, [editing]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(form);
    };

    return (
        <div className="modal show d-block"
             style={{ background: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    {/* ── Header ──────────────────────────────────────── */}
                    <div className="modal-header">
                        <h5 className="modal-title d-flex
                                       align-items-center gap-2">
                            <i className={`bi ${editing
                                ? 'bi-pencil-square'
                                : 'bi-person-plus'} text-primary`} />
                            {editing ? 'Edit Manager' : 'Add Manager'}
                        </h5>
                        <button className="btn-close" onClick={onClose} />
                    </div>

                    {/* ── Error ───────────────────────────────────────── */}
                    {error && (
                        <div className="mx-3 mt-3 alert alert-danger
                                        py-2 d-flex align-items-center gap-2"
                             style={{ fontSize: 13 }}>
                            <i className="bi bi-exclamation-circle" />
                            {error}
                        </div>
                    )}

                    {/* ── Form ────────────────────────────────────────── */}
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">

                            {/* Full Name */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Full Name <span className="text-danger">*</span>
                                </label>
                                <div className="input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-person" />
                                    </span>
                                    <input
                                        name="fullName"
                                        className="form-control"
                                        placeholder="Enter full name"
                                        value={form.fullName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Email <span className="text-danger">*</span>
                                </label>
                                <div className="input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-envelope" />
                                    </span>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="Enter email address"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="mb-1">
                                <label className="form-label">
                                    {editing
                                        ? 'New Password'
                                        : 'Password'
                                    }
                                    {!editing &&
                                        <span className="text-danger"> *</span>
                                    }
                                </label>
                                <div className="input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-lock" />
                                    </span>
                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        placeholder={editing
                                            ? 'Leave blank to keep current'
                                            : 'Min 6 characters'}
                                        value={form.password}
                                        onChange={handleChange}
                                        required={!editing}
                                        minLength={editing ? 0 : 6}
                                    />
                                </div>
                                {editing && (
                                    <small className="text-muted">
                                        Leave blank to keep the current password
                                    </small>
                                )}
                            </div>
                        </div>

                        {/* ── Footer ──────────────────────────────────── */}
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
                                        <i className={`bi ${editing
                                            ? 'bi-check-lg'
                                            : 'bi-plus-lg'} me-2`} />
                                        {editing
                                            ? 'Update Manager'
                                            : 'Create Manager'}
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

export default ManagerForm;