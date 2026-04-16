
export const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-US', {
        year:  'numeric',
        month: 'short',
        day:   'numeric'
    });
};

export const formatDateTime = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleString('en-US', {
        year:   'numeric',
        month:  'short',
        day:    'numeric',
        hour:   '2-digit',
        minute: '2-digit'
    });
};

export const formatShortDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-US', {
        day:   'numeric',
        month: 'short'
    });
};

export const formatRelativeTime = (dateStr) => {
    if (!dateStr) return '—';
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins  = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days  = Math.floor(diff / 86400000);

    if (mins  < 1)   return 'Just now';
    if (mins  < 60)  return `${mins} minute${mins  !== 1 ? 's' : ''} ago`;
    if (hours < 24)  return `${hours} hour${hours  !== 1 ? 's' : ''} ago`;
    if (days  < 30)  return `${days} day${days     !== 1 ? 's' : ''} ago`;
    return formatDate(dateStr);
};

export const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
};

export const formatScore = (score) => {
    if (score === null || score === undefined) return '0.0';
    return parseFloat(score).toFixed(1);
};

export const getScoreVariant = (score) => {
    const s = parseFloat(score);
    if (s >= 15) return 'success';
    if (s >= 8)  return 'warning';
    return 'danger';
};

export const getScoreLabel = (score) => {
    const s = parseFloat(score);
    if (s >= 15) return 'Excellent';
    if (s >= 8)  return 'Good';
    if (s >= 4)  return 'Average';
    return 'Low';
};

export const scoreToPercent = (score, maxScore = 30) => {
    return Math.min((parseFloat(score) / maxScore) * 100, 100).toFixed(1);
};

export const formatNumber = (num) => {
    if (!num && num !== 0) return '—';
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
    if (num >= 1_000)     return `${(num / 1_000).toFixed(1)}K`;
    return num.toLocaleString();
};

export const toTitleCase = (str) => {
    if (!str) return '';
    return str
        .toLowerCase()
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
};

export const emailToUsername = (email) => {
    if (!email) return '';
    return email.split('@')[0];
};

export const getInitials = (fullName) => {
    if (!fullName) return '?';
    const parts = fullName.trim().split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0))
        .toUpperCase();
};

export const formatGitHubEventType = (type) => {
    if (!type) return 'Event';
    return type.replace('Event', '');
};

export const getGitHubEventColor = (type) => {
    const map = {
        PushEvent:            'primary',
        PullRequestEvent:     'success',
        IssuesEvent:          'warning',
        CreateEvent:          'info',
        DeleteEvent:          'danger',
        ForkEvent:            'secondary',
        WatchEvent:           'warning',
        IssueCommentEvent:    'info',
        PullRequestReviewEvent: 'success'
    };
    return map[type] || 'secondary';
};

export const getGitHubEventIcon = (type) => {
    const map = {
        PushEvent:              'bi-arrow-up-circle',
        PullRequestEvent:       'bi-arrow-left-right',
        IssuesEvent:            'bi-exclamation-circle',
        CreateEvent:            'bi-plus-circle',
        DeleteEvent:            'bi-trash',
        ForkEvent:              'bi-diagram-2',
        WatchEvent:             'bi-star',
        IssueCommentEvent:      'bi-chat',
        PullRequestReviewEvent: 'bi-check-circle'
    };
    return map[type] || 'bi-activity';
};