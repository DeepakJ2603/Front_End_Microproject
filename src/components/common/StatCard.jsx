const StatCard = ({ label, value, icon, variant = 'primary' }) => (
    <div className={`stat-card ${variant}`}>
        <div className="d-flex justify-content-between align-items-start">
            <div>
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
            </div>
            <i className={`bi ${icon} stat-icon`} />
        </div>
    </div>
);

export default StatCard;