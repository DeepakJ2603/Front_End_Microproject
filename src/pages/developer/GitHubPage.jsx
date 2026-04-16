import { useEffect, useState } from 'react';
import Sidebar           from '../../components/common/Sidebar';
import Navbar            from '../../components/common/Navbar';
import LoadingSpinner    from '../../components/common/LoadingSpinner';
import ErrorMessage      from '../../components/common/ErrorMessage';
import { getGitHubProfile,
         getGitHubRepos,
         getGitHubEvents } from '../../api/developerApi';

const GitHubPage = () => {
    const [profile, setProfile] = useState(null);
    const [repos,   setRepos]   = useState([]);
    const [events,  setEvents]  = useState([]);
    const [loading, setLoading] = useState(true);
    const [error,   setError]   = useState('');
    const [tab,     setTab]     = useState('repos');

    useEffect(() => {
        Promise.all([
            getGitHubProfile(),
            getGitHubRepos(),
            getGitHubEvents()
        ])
        .then(([p, r, e]) => {
            setProfile(p.data.data);
            setRepos(r.data.data   || []);
            setEvents(e.data.data  || []);
        })
        .catch(() => setError('Failed to load GitHub data'))
        .finally(() => setLoading(false));
    }, []);

    return (
        <div className="main-layout">
            <Sidebar />
            <Navbar title="GitHub Activity" />
            <div className="main-content">

                <div className="page-header">
                    <h2>GitHub Activity</h2>
                    <p>Your GitHub profile, repositories and recent events</p>
                </div>

                {error   && <ErrorMessage message={error} />}
                {loading ? <LoadingSpinner /> : (
                    <>
                        {/* ── GitHub Profile Card ──────────────────────── */}
                        {profile && Object.keys(profile).length > 0 && (
                            <div className="github-card mb-4">
                                <div className="github-header">
                                    <img
                                        src={profile.avatar_url}
                                        className="github-avatar"
                                        alt="avatar"
                                    />
                                    <div>
                                        <h5 className="mb-1 fw-bold">
                                            {profile.name || profile.login}
                                        </h5>
                                        <p className="mb-2 opacity-75"
                                           style={{ fontSize: 13 }}>
                                            {profile.bio || 'No bio'}
                                        </p>
                                        <div className="d-flex gap-3">
                                            <small>
                                                <i className="bi bi-people me-1"/>
                                                {profile.followers} followers
                                            </small>
                                            <small>
                                                <i className="bi bi-journal-code me-1"/>
                                                {profile.public_repos} repos
                                            </small>
                                            {profile.location && (
                                                <small>
                                                    <i className="bi bi-geo-alt me-1"/>
                                                    {profile.location}
                                                </small>
                                            )}
                                        </div>
                                    </div>
                                    <div className="ms-auto">
                                        <a
                                            href={profile.html_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-light btn-sm">
                                            <i className="bi bi-github me-2"/>
                                            View Profile
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}

                        <ul className="nav nav-tabs mb-4">
                            <li className="nav-item">
                                <button
                                    className={`nav-link ${tab==='repos'
                                        ?'active':''}`}
                                    onClick={() => setTab('repos')}>
                                    <i className="bi bi-journal-code me-2"/>
                                    Repositories ({repos.length})
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    className={`nav-link ${tab==='events'
                                        ?'active':''}`}
                                    onClick={() => setTab('events')}>
                                    <i className="bi bi-activity me-2"/>
                                    Recent Events ({events.length})
                                </button>
                            </li>
                        </ul>

                        {tab === 'repos' && (
                            <div className="row g-3">
                                {repos.slice(0, 12).map((r, i) => (
                                    <div key={i} className="col-md-6 col-xl-4">
                                        <div className="card h-100">
                                            <div className="card-body">
                                                <div className="d-flex
                                                     justify-content-between
                                                     align-items-start mb-2">
                                                    <h6 className="fw-bold mb-0">
                                                        <i className="bi
                                                           bi-journal-code
                                                           me-2 text-primary"/>
                                                        {r.name}
                                                    </h6>
                                                    {r.private
                                                        ? <span className="badge bg-secondary">
                                                            Private
                                                          </span>
                                                        : <span className="badge bg-success">
                                                            Public
                                                          </span>
                                                    }
                                                </div>
                                                <p className="text-muted mb-3"
                                                   style={{ fontSize: 12 }}>
                                                    {r.description ||
                                                        'No description'}
                                                </p>
                                                <div className="d-flex
                                                     gap-3 mb-3">
                                                    {r.language && (
                                                        <small className="text-muted">
                                                            <i className="bi
                                                               bi-circle-fill
                                                               me-1
                                                               text-warning"/>
                                                            {r.language}
                                                        </small>
                                                    )}
                                                    <small className="text-muted">
                                                        <i className="bi
                                                           bi-star me-1"/>
                                                        {r.stargazers_count}
                                                    </small>
                                                    <small className="text-muted">
                                                        <i className="bi
                                                           bi-diagram-2 me-1"/>
                                                        {r.forks_count}
                                                    </small>
                                                </div>
                                                <a href={r.html_url}
                                                   target="_blank"
                                                   rel="noreferrer"
                                                   className="btn btn-sm
                                                              btn-outline-primary
                                                              w-100">
                                                    View on GitHub
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {repos.length === 0 && (
                                    <div className="col-12 text-center
                                                    text-muted py-5">
                                        No repositories found
                                    </div>
                                )}
                            </div>
                        )}

                        {tab === 'events' && (
                            <div className="card">
                                <div className="card-body p-0">
                                    {events.slice(0,20).map((e, i) => (
                                        <div key={i}
                                             className="d-flex
                                              align-items-center
                                              gap-3 p-3 border-bottom">
                                            <div className="avatar-placeholder"
                                                 style={{ width:36,
                                                          height:36,
                                                          fontSize:14,
                                                          flexShrink:0 }}>
                                                <i className="bi bi-activity"/>
                                            </div>
                                            <div>
                                                <div style={{ fontSize:13,
                                                              fontWeight:600 }}>
                                                    {e.type}
                                                </div>
                                                <small className="text-muted">
                                                    {e.repo?.name}
                                                </small>
                                            </div>
                                            <small className="text-muted ms-auto">
                                                {new Date(e.created_at)
                                                    .toLocaleDateString()}
                                            </small>
                                        </div>
                                    ))}
                                    {events.length === 0 && (
                                        <div className="text-center
                                                        text-muted py-5">
                                            No recent events
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default GitHubPage;