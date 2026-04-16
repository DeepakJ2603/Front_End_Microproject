import { useNavigate } from 'react-router-dom';

const TeamCard = ({ team, onEdit, onDelete }) => {
    const navigate = useNavigate();

    const memberCount = team.members?.length || 0;
    const totalScore  = parseFloat(team.totalProductivityScore || 0);
    const avgScore    = memberCount
        ? (totalScore / memberCount).toFixed(1)
        : '0.0';

    const getScoreColor = (s) => {
        if (s >= 15) return '#16a34a';
        if (s >= 8)  return '#d97706';
        return '#dc2626';
    };

    return (
        <div className="card h-100">
            <div className="card-body d-flex flex-column">

                <div className="d-flex justify-content-between
                                align-items-start mb-3">
                    <div className="d-flex align-items-center gap-2">
                        {/* Team Icon */}
                        <div style={{
                            width: 40, height: 40,
                            borderRadius: 10,
                            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                        }}>
                            <i className="bi bi-diagram-3-fill text-white"
                               style={{ fontSize: 18 }} />
                        </div>
                        <div>
                            <h6 className="fw-bold mb-0"
                                style={{ fontSize: 14 }}>
                                {team.name}
                            </h6>
                            <small className="text-muted">
                                {memberCount} member{memberCount !== 1
                                    ? 's' : ''}
                            </small>
                        </div>
                    </div>

                    <div className="dropdown">
                        <button className="btn btn-sm btn-outline-secondary"
                                data-bs-toggle="dropdown">
                            <i className="bi bi-three-dots-vertical" />
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end">
                            <li>
                                <button className="dropdown-item"
                                        onClick={() =>
                                            navigate(`/manager/teams/${team.id}`)}>
                                    <i className="bi bi-eye me-2 text-primary" />
                                    View Details
                                </button>
                            </li>
                            <li>
                                <button className="dropdown-item"
                                        onClick={() => onEdit(team)}>
                                    <i className="bi bi-pencil me-2 text-secondary" />
                                    Edit Team
                                </button>
                            </li>
                            <li><hr className="dropdown-divider" /></li>
                            <li>
                                <button className="dropdown-item text-danger"
                                        onClick={() => onDelete(team.id)}>
                                    <i className="bi bi-trash me-2" />
                                    Delete Team
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>

                <p className="text-muted mb-3"
                   style={{ fontSize: 12, minHeight: 36 }}>
                    {team.description || 'No description provided.'}
                </p>

                <div className="row g-2 mb-3">
                    <div className="col-6">
                        <div className="p-2 rounded text-center"
                             style={{ background: '#f8fafc',
                                      border: '1px solid #e2e8f0' }}>
                            <div className="fw-bold"
                                 style={{ fontSize: 18,
                                          color: getScoreColor(totalScore) }}>
                                {totalScore.toFixed(1)}
                            </div>
                            <small className="text-muted">Total Score</small>
                        </div>
                    </div>
                    <div className="col-6">
                        <div className="p-2 rounded text-center"
                             style={{ background: '#f8fafc',
                                      border: '1px solid #e2e8f0' }}>
                            <div className="fw-bold"
                                 style={{ fontSize: 18,
                                          color: getScoreColor(
                                              parseFloat(avgScore)) }}>
                                {avgScore}
                            </div>
                            <small className="text-muted">Avg Score</small>
                        </div>
                    </div>
                </div>

                {memberCount > 0 && (
                    <div className="d-flex align-items-center
                                    gap-2 mb-3">
                        <div className="d-flex"
                             style={{ marginRight: 4 }}>
                            {team.members.slice(0, 4).map((m, i) => (
                                m.avatarUrl
                                    ? <img
                                        key={m.id}
                                        src={m.avatarUrl}
                                        title={m.fullName}
                                        style={{
                                            width: 26, height: 26,
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                            border: '2px solid #fff',
                                            marginLeft: i > 0 ? -8 : 0
                                        }} />
                                    : <div
                                        key={m.id}
                                        className="avatar-placeholder"
                                        title={m.fullName}
                                        style={{
                                            width: 26, height: 26,
                                            fontSize: 11,
                                            border: '2px solid #fff',
                                            marginLeft: i > 0 ? -8 : 0
                                        }}>
                                          {m.fullName?.charAt(0)}
                                      </div>
                            ))}
                        </div>
                        {memberCount > 4 && (
                            <small className="text-muted">
                                +{memberCount - 4} more
                            </small>
                        )}
                    </div>
                )}

                <div className="mt-auto">
                    <button
                        className="btn btn-outline-primary btn-sm w-100"
                        onClick={() =>
                            navigate(`/manager/teams/${team.id}`)}>
                        <i className="bi bi-arrow-right me-2" />
                        View Team
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TeamCard;