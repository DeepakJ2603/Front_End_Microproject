const MemberList = ({ members, onRemove }) => {

    if (!members || members.length === 0) {
        return (
            <div className="text-center text-muted py-5">
                <i className="bi bi-people d-block fs-2 mb-2 opacity-25" />
                <p className="mb-0">No members in this team yet.</p>
                <small>Add developers from the panel on the right.</small>
            </div>
        );
    }

    const getScoreColor = (score) => {
        if (score >= 15) return 'success';
        if (score >= 8)  return 'warning';
        return 'danger';
    };

    return (
        <div>
            {members.map((m, i) => {
                const score = parseFloat(m.productivityScore || 0);
                return (
                    <div key={m.id}
                         className="d-flex align-items-center
                                    justify-content-between p-3"
                         style={{
                             borderBottom: i < members.length - 1
                                 ? '1px solid #f1f5f9' : 'none'
                         }}>
                        <div className="d-flex align-items-center gap-3">

                            <div style={{
                                width: 24, height: 24,
                                borderRadius: '50%',
                                background: '#f1f5f9',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 11,
                                fontWeight: 700,
                                color: '#64748b',
                                flexShrink: 0
                            }}>
                                {i + 1}
                            </div>

                            {m.avatarUrl
                                ? <img
                                    src={m.avatarUrl}
                                    alt="avatar"
                                    style={{
                                        width: 38, height: 38,
                                        borderRadius: '50%',
                                        objectFit: 'cover',
                                        flexShrink: 0
                                    }} />
                                : <div
                                    className="avatar-placeholder"
                                    style={{
                                        width: 38, height: 38,
                                        fontSize: 15, flexShrink: 0
                                    }}>
                                      {m.fullName?.charAt(0)?.toUpperCase()}
                                  </div>
                            }

                            <div>
                                <div style={{
                                    fontWeight: 600, fontSize: 13
                                }}>
                                    {m.fullName}
                                </div>
                                {m.githubUsername && (
                                    <a href={`https://github.com/${m.githubUsername}`}
                                       target="_blank"
                                       rel="noreferrer"
                                       className="text-decoration-none"
                                       style={{ fontSize: 12,
                                                color: '#64748b' }}>
                                        <i className="bi bi-github me-1" />
                                        @{m.githubUsername}
                                    </a>
                                )}
                            </div>
                        </div>

                        <div className="d-flex align-items-center gap-3">

                            {/* Score */}
                            <div className="text-end">
                                <div className={`badge bg-${getScoreColor(score)}
                                                 px-2 py-1`}
                                     style={{ fontSize: 12 }}>
                                    {score.toFixed(1)}
                                </div>
                                <div style={{ fontSize: 10,
                                              color: '#94a3b8',
                                              marginTop: 2 }}>
                                    score
                                </div>
                            </div>

                            {onRemove && (
                                <button
                                    className="btn btn-sm btn-outline-danger"
                                    title="Remove from team"
                                    onClick={() => onRemove(m.id)}>
                                    <i className="bi bi-person-dash" />
                                </button>
                            )}
                        </div>
                    </div>
                );
            })}

            <div className="d-flex justify-content-between align-items-center
                            p-3 mt-1"
                 style={{ background: '#f8fafc',
                          borderTop: '2px solid #e2e8f0',
                          borderRadius: '0 0 8px 8px' }}>
                <span style={{ fontSize: 13, fontWeight: 600,
                               color: '#475569' }}>
                    Team Total Score
                </span>
                <span className="badge bg-primary px-3 py-2"
                      style={{ fontSize: 13 }}>
                    {members.reduce((acc, m) =>
                        acc + parseFloat(m.productivityScore || 0), 0
                    ).toFixed(1)}
                </span>
            </div>
        </div>
    );
};

export default MemberList;