import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar        from '../../components/common/Sidebar';
import Navbar         from '../../components/common/Navbar';
import StatCard       from '../../components/common/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage   from '../../components/common/ErrorMessage';
import MemberList     from '../../components/manager/MemberList';
import useTeams       from '../../hooks/useTeams';
import { formatScore } from '../../components/utils/formatUtils';

const TeamDetailPage = () => {
    const { id }   = useParams();
    const navigate = useNavigate();
    const [search, setSearch] = useState('');

    const {
        activeTeam, teamLoading,
        error, addingId,
        fetchTeamById,
        addTeamMember,
        removeTeamMember,
        availableDevelopers
    } = useTeams();

    useEffect(() => { fetchTeamById(id); }, [id]);

    const handleAdd = (devId) => addTeamMember(id, devId);

    const handleRemove = (devId) => {
        if (!window.confirm('Remove this member?')) return;
        removeTeamMember(id, devId);
    };

    const filtered = availableDevelopers.filter(d =>
        d.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        d.githubUsername?.toLowerCase().includes(search.toLowerCase())
    );

    const team        = activeTeam;
    const totalScore  = parseFloat(team?.totalProductivityScore || 0);
    const memberCount = team?.members?.length || 0;
    const avgScore    = memberCount
        ? (totalScore / memberCount).toFixed(1)
        : '0.0';

    return (
        <div className="main-layout">
            <Sidebar />
            <Navbar title="Team Details" />
            <div className="main-content">

                <button
                    className="btn btn-sm btn-outline-secondary mb-4"
                    onClick={() => navigate('/manager/teams')}>
                    <i className="bi bi-arrow-left me-2" />
                    Back to Teams
                </button>

                {error      && <ErrorMessage message={error} />}
                {teamLoading ? <LoadingSpinner /> : team && (
                    <>
                        <div className="card mb-4"
                             style={{
                                 background:
                                     'linear-gradient(135deg,#1e1b4b,#312e81)',
                                 border: 'none'
                             }}>
                            <div className="card-body p-4">
                                <div className="d-flex
                                     justify-content-between
                                     align-items-center">
                                    <div className="d-flex
                                         align-items-center gap-3">
                                        <div style={{
                                            width: 56, height: 56,
                                            borderRadius: 14,
                                            background:
                                                'rgba(255,255,255,0.15)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <i className="bi
                                               bi-diagram-3-fill
                                               text-white fs-4" />
                                        </div>
                                        <div className="text-white">
                                            <h4 className="fw-bold mb-1">
                                                {team.name}
                                            </h4>
                                            <p className="mb-0 opacity-75"
                                               style={{ fontSize: 13 }}>
                                                {team.description ||
                                                    'No description'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-white text-end">
                                        <div className="fw-bold fs-3">
                                            {formatScore(totalScore)}
                                        </div>
                                        <small className="opacity-75">
                                            Total Score
                                        </small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="row g-4 mb-4">
                            <div className="col-sm-4">
                                <StatCard label="Members"
                                          value={memberCount}
                                          icon="bi-people"
                                          variant="primary" />
                            </div>
                            <div className="col-sm-4">
                                <StatCard label="Total Score"
                                          value={formatScore(totalScore)}
                                          icon="bi-trophy"
                                          variant="success" />
                            </div>
                            <div className="col-sm-4">
                                <StatCard label="Avg Score"
                                          value={avgScore}
                                          icon="bi-graph-up"
                                          variant="info" />
                            </div>
                        </div>

                        <div className="row g-4">
                            <div className="col-lg-8">
                                <div className="card">
                                    <div className="card-header">
                                        <i className="bi bi-people
                                           me-2 text-primary" />
                                        Members ({memberCount})
                                    </div>
                                    <MemberList
                                        members={team.members}
                                        onRemove={handleRemove} />
                                </div>
                            </div>

                            <div className="col-lg-4">
                                <div className="card">
                                    <div className="card-header">
                                        <i className="bi bi-person-plus
                                           me-2 text-success" />
                                        Add Members
                                    </div>
                                    <div className="card-body p-2">
                                        <div className="input-group
                                             input-group-sm mb-2">
                                            <span className="input-group-text">
                                                <i className="bi bi-search" />
                                            </span>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Search..."
                                                value={search}
                                                onChange={e =>
                                                    setSearch(e.target.value)}
                                            />
                                        </div>
                                        <div style={{ maxHeight: 340,
                                                      overflowY: 'auto' }}>
                                            {filtered.length === 0
                                                ? <div className="text-center
                                                       text-muted py-4">
                                                      <i className="bi
                                                         bi-check-all
                                                         d-block fs-3 mb-2
                                                         text-success" />
                                                      <small>
                                                          All developers added
                                                      </small>
                                                  </div>
                                                : filtered.map(d => (
                                                    <div key={d.id}
                                                         className="d-flex
                                                          align-items-center
                                                          justify-content-between
                                                          p-2 rounded mb-1"
                                                         style={{
                                                             background:'#f8fafc'
                                                         }}>
                                                        <div className="d-flex
                                                             align-items-center
                                                             gap-2">
                                                            {d.avatarUrl
                                                                ? <img
                                                                    src={d.avatarUrl}
                                                                    style={{
                                                                        width:28,
                                                                        height:28,
                                                                        borderRadius:'50%'
                                                                    }} alt="" />
                                                                : <div
                                                                    className="avatar-placeholder"
                                                                    style={{
                                                                        width:28,
                                                                        height:28,
                                                                        fontSize:11
                                                                    }}>
                                                                      {d.fullName?.charAt(0)}
                                                                  </div>
                                                            }
                                                            <div>
                                                                <div style={{
                                                                    fontSize:12,
                                                                    fontWeight:600
                                                                }}>
                                                                    {d.fullName}
                                                                </div>
                                                                <small className="text-muted">
                                                                    @{d.githubUsername}
                                                                </small>
                                                            </div>
                                                        </div>
                                                        <button
                                                            className="btn
                                                                       btn-sm
                                                                       btn-success"
                                                            onClick={() =>
                                                                handleAdd(d.id)}
                                                            disabled={
                                                                addingId===d.id}>
                                                            {addingId === d.id
                                                                ? <span className="spinner-border spinner-border-sm" />
                                                                : <i className="bi bi-plus" />
                                                            }
                                                        </button>
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default TeamDetailPage;