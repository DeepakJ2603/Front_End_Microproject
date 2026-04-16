import { useState } from 'react';

const DeveloperTable = ({ developers, onDelete }) => {
    const [search, setSearch] = useState('');

    const filtered = developers.filter(d =>
        d.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        d.email?.toLowerCase().includes(search.toLowerCase()) ||
        d.githubUsername?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="card">
            {/* ── Search Bar ──────────────────────────────────────────── */}
            <div className="card-header d-flex justify-content-between
                            align-items-center">
                <span>
                    <i className="bi bi-code-slash me-2 text-primary" />
                    Developers ({developers.length})
                </span>
                <div style={{ width: 260 }}>
                    <div className="input-group input-group-sm">
                        <span className="input-group-text">
                            <i className="bi bi-search" />
                        </span>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by name, email, GitHub..."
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
                            <th>Developer</th>
                            <th>Email</th>
                            <th>GitHub</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((d, i) => (
                            <tr key={d.id}>
                                <td className="text-muted">{i + 1}</td>

                                {/* ── Avatar + Name ─────────────────── */}
                                <td>
                                    <div className="d-flex
                                         align-items-center gap-2">
                                        {d.avatarUrl
                                            ? <img
                                                src={d.avatarUrl}
                                                alt="avatar"
                                                style={{ width: 32,
                                                         height: 32,
                                                         borderRadius: '50%',
                                                         objectFit: 'cover' }}
                                              />
                                            : <div
                                                className="avatar-placeholder"
                                                style={{ width: 32,
                                                         height: 32,
                                                         fontSize: 13 }}>
                                                  {d.fullName?.charAt(0)
                                                              ?.toUpperCase()}
                                              </div>
                                        }
                                        <div>
                                            <div style={{ fontWeight: 600,
                                                          fontSize: 13 }}>
                                                {d.fullName}
                                            </div>
                                        </div>
                                    </div>
                                </td>

                                {/* ── Email ─────────────────────────── */}
                                <td className="text-muted"
                                    style={{ fontSize: 13 }}>
                                    {d.email}
                                </td>

                                {/* ── GitHub ────────────────────────── */}
                                <td>
                                    {d.githubUsername
                                        ? <a
                                            href={`https://github.com/${d.githubUsername}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-decoration-none
                                                       d-flex align-items-center
                                                       gap-1"
                                            style={{ fontSize: 13 }}>
                                              <i className="bi bi-github" />
                                              {d.githubUsername}
                                          </a>
                                        : <span className="text-muted">—</span>
                                    }
                                </td>

                                {/* ── Role Badge ────────────────────── */}
                                <td>
                                    <span className="role-badge developer">
                                        Developer
                                    </span>
                                </td>

                                {/* ── Actions ───────────────────────── */}
                                <td>
                                    <button
                                        className="btn btn-sm
                                                   btn-outline-danger"
                                        title="Delete developer"
                                        onClick={() => onDelete(d.id)}>
                                        <i className="bi bi-trash" />
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {/* ── Empty State ───────────────────────────── */}
                        {filtered.length === 0 && (
                            <tr>
                                <td colSpan="6"
                                    className="text-center text-muted py-5">
                                    <i className="bi bi-code-slash
                                       d-block fs-2 mb-2 opacity-25" />
                                    {search
                                        ? `No results for "${search}"`
                                        : 'No developers yet'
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
                    Showing {filtered.length} of {developers.length} developers
                </div>
            )}
        </div>
    );
};

export default DeveloperTable;