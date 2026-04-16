const LoadingSpinner = ({ fullscreen = false }) => {
    if (fullscreen) {
        return (
            <div className="loading-fullscreen">
                <div className="text-center">
                    <div className="spinner-border text-primary mb-3"
                         style={{ width: 40, height: 40 }} />
                    <div style={{ color: '#64748b', fontSize: 14 }}>
                        Loading...
                    </div>
                </div>
            </div>
        );
    }
    return (
        <div className="text-center py-5">
            <div className="spinner-border text-primary" />
        </div>
    );
};

export default LoadingSpinner;