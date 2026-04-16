import { useState, useEffect } from 'react';

const TeamForm = ({ editing, developers, onSave, onClose, saving, error }) => {

    const [form, setForm] = useState({
        name: '', description: '', memberIds: []
    });

    useEffect(() => {
        if (editing) {
            setForm({
                name:        editing.name        || '',
                description: editing.description || '',
                memberIds:   editing.members?.map(m => m.id) || []
            });
        } else {
            setForm({ name: '', description: '', memberIds: [] });
        }
    }, [editing]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const toggleMember = (id) => {
        setForm(f => ({
            ...f,
            memberIds: f.memberIds.includes(id)
                ? f.memberIds.filter(x => x !== id)
                : [...f.memberIds, id]
        }));
    };

    const selectAll = () => {
        setForm(f => ({
            ...f,
            memberIds: developers.map(d => d.id)
        }));
    };

    const clearAll = () => {
        setForm(f => ({ ...f, memberIds: [] }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(form);
    };

    return (
        <div className="modal show d-block"
             style={{ background: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered modal-lg">
                <div className="modal-content">

                    <div className="modal-header">
                        <h5 className="modal-title d-flex
                                       align-items-center gap-2">
                            <i className={`bi ${editing
                                ? 'bi-pencil-square'
                                : 'bi-diagram-3'} text-primary`} />
                            {editing ? 'Edit Team' : 'Create New Team'}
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
                            <div className="row g-3">

                                <div className="col-md-5">

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Team Name{' '}
                                            <span className="text-danger">*</span>
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text">
                                                <i className="bi bi-diagram-3" />
                                            </span>
                                            <input
                                                name="name"
                                                className="form-control"
                                                placeholder="e.g. Backend Team"
                                                value={form.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Description
                                        </label>
                                        <textarea
                                            name="description"
                                            className="form-control"
                                            rows={4}
                                            placeholder="What does this team work on?"
                                            value={form.description}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="p-3 rounded"
                                         style={{ background: '#f8fafc',
                                                  border: '1px solid #e2e8f0' }}>
                                        <small className="text-muted
                                                          d-block mb-1">
                                            Summary
                                        </small>
                                        <div className="d-flex
                                             justify-content-between">
                                            <small>Members Selected</small>
                                            <span className="badge bg-primary">
                                                {form.memberIds.length}
                                            </span>
                                        </div>
                                        <div className="d-flex
                                             justify-content-between mt-1">
                                            <small>Available Developers</small>
                                            <span className="badge bg-secondary">
                                                {developers.length}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-md-7">
                                    <div className="d-flex justify-content-between
                                                    align-items-center mb-2">
                                        <label className="form-label mb-0">
                                            Select Members
                                        </label>
                                        <div className="d-flex gap-2">
                                            <button
                                                type="button"
                                                className="btn btn-xs
                                                           btn-outline-primary"
                                                style={{ fontSize: 11,
                                                         padding: '2px 8px' }}
                                                onClick={selectAll}>
                                                Select All
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-xs
                                                           btn-outline-secondary"
                                                style={{ fontSize: 11,
                                                         padding: '2px 8px' }}
                                                onClick={clearAll}>
                                                Clear
                                            </button>
                                        </div>
                                    </div>

                                    <div className="border rounded"
                                         style={{ maxHeight: 280,
                                                  overflowY: 'auto' }}>
                                        {developers.length === 0 ? (
                                            <div className="text-center
                                                            text-muted py-4">
                                                <i className="bi bi-people
                                                   d-block fs-4 mb-2
                                                   opacity-25" />
                                                No developers available
                                            </div>
                                        ) : (
                                            developers.map((d, i) => {
                                                const checked = form.memberIds
                                                    .includes(d.id);
                                                return (
                                                    <div
                                                        key={d.id}
                                                        onClick={() =>
                                                            toggleMember(d.id)}
                                                        className="d-flex
                                                         align-items-center
                                                         gap-3 p-3"
                                                        style={{
                                                            cursor: 'pointer',
                                                            borderBottom:
                                                                i < developers.length - 1
                                                                    ? '1px solid #f1f5f9'
                                                                    : 'none',
                                                            background: checked
                                                                ? '#eff6ff'
                                                                : 'transparent',
                                                            transition:
                                                                'background 0.15s'
                                                        }}>

                                                        {/* Checkbox */}
                                                        <input
                                                            type="checkbox"
                                                            className="form-check-input
                                                                       mt-0"
                                                            checked={checked}
                                                            onChange={() =>
                                                                toggleMember(d.id)}
                                                            onClick={e =>
                                                                e.stopPropagation()}
                                                        />

                                                        {/* Avatar */}
                                                        {d.avatarUrl
                                                            ? <img
                                                                src={d.avatarUrl}
                                                                style={{
                                                                    width: 32,
                                                                    height: 32,
                                                                    borderRadius: '50%',
                                                                    objectFit: 'cover',
                                                                    flexShrink: 0
                                                                }} alt="" />
                                                            : <div
                                                                className="avatar-placeholder"
                                                                style={{
                                                                    width: 32,
                                                                    height: 32,
                                                                    fontSize: 12,
                                                                    flexShrink: 0
                                                                }}>
                                                                  {d.fullName?.charAt(0)}
                                                              </div>
                                                        }

                                                        {/* Info */}
                                                        <div className="flex-grow-1">
                                                            <div style={{
                                                                fontWeight: 600,
                                                                fontSize: 13
                                                            }}>
                                                                {d.fullName}
                                                            </div>
                                                            {d.githubUsername && (
                                                                <small className="text-muted">
                                                                    <i className="bi bi-github me-1" />
                                                                    @{d.githubUsername}
                                                                </small>
                                                            )}
                                                        </div>

                                                        {/* Score */}
                                                        {checked && (
                                                            <i className="bi
                                                               bi-check-circle-fill
                                                               text-primary"
                                                               style={{
                                                                   fontSize: 16
                                                               }} />
                                                        )}
                                                    </div>
                                                );
                                            })
                                        )}
                                    </div>
                                </div>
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
                                        <i className={`bi ${editing
                                            ? 'bi-check-lg'
                                            : 'bi-plus-lg'} me-2`} />
                                        {editing
                                            ? 'Update Team'
                                            : 'Create Team'}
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

export default TeamForm;