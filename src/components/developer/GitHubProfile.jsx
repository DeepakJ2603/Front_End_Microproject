const GitHubProfile = ({ profile }) => {
    if (!profile || Object.keys(profile).length === 0) {
        return (
            <div className="alert alert-info d-flex align-items-center gap-2">
                <i className="bi bi-github fs-5" />
                <div>
                    <strong>No GitHub profile linked.</strong>
                    <span className="ms-2 text-muted" style={{ fontSize: 13 }}>
                        Login via GitHub to link your profile.
                    </span>
                </div>
            </div>
        );
    }

    return (
        <div className="github-card mb-4">
            <div className="github-header">
                <img
                    src={profile.avatar_url}
                    alt="GitHub Avatar"
                    className="github-avatar"
                />
                <div className="flex-grow-1">
                    <h5 className="mb-1 fw-bold">
                        {profile.name || profile.login}
                    </h5>
                    <p className="mb-2 opacity-75" style={{ fontSize: 13 }}>
                        {profile.bio || 'No bio provided'}
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                        <small>
                            <i className="bi bi-people me-1" />
                            {profile.followers} followers
                        </small>
                        <small>
                            <i className="bi bi-person-check me-1" />
                            {profile.following} following
                        </small>
                        <small>
                            <i className="bi bi-journal-code me-1" />
                            {profile.public_repos} repos
                        </small>
                        {profile.location && (
                            <small>
                                <i className="bi bi-geo-alt me-1" />
                                {profile.location}
                            </small>
                        )}
                        {profile.company && (
                            <small>
                                <i className="bi bi-building me-1" />
                                {profile.company}
                            </small>
                        )}
                        {profile.blog && (
                            <small>
                                <i className="bi bi-link-45deg me-1" />
                                <a href={profile.blog}
                                   target="_blank"
                                   rel="noreferrer"
                                   className="text-white opacity-75">
                                    {profile.blog}
                                </a>
                            </small>
                        )}
                    </div>
                </div>

                <div className="ms-auto d-flex flex-column
                                align-items-end gap-2">
                    <a
                        href={profile.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-light btn-sm">
                        <i className="bi bi-github me-2" />
                        View on GitHub
                    </a>
                    {profile.created_at && (
                        <small className="opacity-50">
                            Joined {new Date(profile.created_at)
                                .toLocaleDateString('en-US', {
                                    month: 'short',
                                    year:  'numeric'
                                })}
                        </small>
                    )}
                </div>
            </div>

            <div className="p-3 bg-white d-flex flex-wrap gap-4
                            border-top">
                <div className="text-center">
                    <div className="fw-bold text-primary fs-5">
                        {profile.public_repos}
                    </div>
                    <small className="text-muted">Repositories</small>
                </div>
                <div className="text-center">
                    <div className="fw-bold text-success fs-5">
                        {profile.followers}
                    </div>
                    <small className="text-muted">Followers</small>
                </div>
                <div className="text-center">
                    <div className="fw-bold text-info fs-5">
                        {profile.following}
                    </div>
                    <small className="text-muted">Following</small>
                </div>
                <div className="text-center">
                    <div className="fw-bold text-warning fs-5">
                        {profile.public_gists || 0}
                    </div>
                    <small className="text-muted">Gists</small>
                </div>
            </div>
        </div>
    );
};

export default GitHubProfile;