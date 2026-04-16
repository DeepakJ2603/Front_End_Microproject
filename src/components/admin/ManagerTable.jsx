import { useState } from 'react';

const ManagerTable = ({ managers, onEdit, onDelete }) => {
    const [search, setSearch] = useState('');

    const filtered = managers.filter(m =>
        m.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        m.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="card">
            {/* ── Card Header + Search ─────────────────────────────────── */}
            <div className="card-header d-flex justify-content-between
                            align-items-center">
                <span>
                    <i className="bi bi-people me-2 text-primary" />
                    Managers ({managers.length})
                </span>
                <div style={{ width: 260 }}>
                    <div className="input-group input-group-sm">
                        <span className="input-group-text">
                            <i className="bi bi-search" />
                        </span>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by name or email..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                        {search && (
                            <button
                                className="btn btn-outline-secondary"
                                onClick={() => setSearch('')}>
                                <i className="bi bi-x" />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Table ───────────────────────────────────────────────── */}
            <div className="card-body p-0">
                <table className="table mb-0">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Manager</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((m, i) => (
                            <tr key={m.id}>
                                <td className="text-muted">{i + 1}</td>

                                {/* ── Avatar + Name ─────────────────── */}
                                <td>
                                    <div className="d-flex
                                         align-items-center gap-2">
                                        <div
                                            className="avatar-placeholder"
                                            style={{ width: 32,
                                                     height: 32,
                                                     fontSize: 13 }}>
                                            {m.fullName?.charAt(0)
                                                        ?.toUpperCase()}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 600,
                                                          fontSize: 13 }}>
                                                {m.fullName}
                                            </div>
                                        </div>
                                    </div>
                                </td>

                                {/* ── Email ─────────────────────────── */}
                                <td className="text-muted"
                                    style={{ fontSize: 13 }}>
                                    {m.email}
                                </td>

                                {/* ── Role Badge ────────────────────── */}
                                <td>
                                    <span className="role-badge manager">
                                        Manager
                                    </span>
                                </td>

                                {/* ── Actions ───────────────────────── */}
                                <td>
                                    <button
                                        className="btn btn-sm
                                                   btn-outline-primary me-2"
                                        title="Edit manager"
                                        onClick={() => onEdit(m)}>
                                        <i className="bi bi-pencil" />
                                    </button>
                                    <button
                                        className="btn btn-sm
                                                   btn-outline-danger"
                                        title="Delete manager"
                                        onClick={() => onDelete(m.id)}>
                                        <i className="bi bi-trash" />
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {/* ── Empty State ───────────────────────────── */}
                        {filtered.length === 0 && (
                            <tr>
                                <td colSpan="5"
                                    className="text-center text-muted py-5">
                                    <i className="bi bi-people
                                       d-block fs-2 mb-2 opacity-25" />
                                    {search
                                        ? `No results for "${search}"`
                                        : 'No managers yet'
                                    }
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* ── Footer count ────────────────────────────────────────── */}
            {filtered.length > 0 && (
                <div className="card-footer text-muted"
                     style={{ fontSize: 12 }}>
                    Showing {filtered.length} of {managers.length} managers
                </div>
            )}
        </div>
    );
};

export default ManagerTable;