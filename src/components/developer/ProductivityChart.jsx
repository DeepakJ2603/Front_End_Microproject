import { useEffect, useRef } from 'react';

const ProductivityChart = ({ metrics }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!metrics || metrics.length === 0) return;

        const canvas  = canvasRef.current;
        const ctx     = canvas.getContext('2d');
        const sorted  = [...metrics]
            .sort((a, b) => new Date(a.metricDate) - new Date(b.metricDate))
            .slice(-10);  // last 10 records

        const W = canvas.width  = canvas.offsetWidth;
        const H = canvas.height = 220;

        ctx.clearRect(0, 0, W, H);

        const padL = 48, padR = 20, padT = 20, padB = 48;
        const chartW = W - padL - padR;
        const chartH = H - padT - padB;

        const scores  = sorted.map(m => parseFloat(m.productivityScore));
        const maxScore = Math.max(...scores, 1);
        const step     = chartW / (sorted.length - 1 || 1);

        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth   = 1;
        [0, 0.25, 0.5, 0.75, 1].forEach(ratio => {
            const y = padT + chartH * (1 - ratio);
            ctx.beginPath();
            ctx.moveTo(padL, y);
            ctx.lineTo(W - padR, y);
            ctx.stroke();

            ctx.fillStyle  = '#94a3b8';
            ctx.font       = '10px Inter, sans-serif';
            ctx.textAlign  = 'right';
            ctx.fillText(
                (maxScore * ratio).toFixed(1), padL - 6, y + 3);
        });

        const gradient = ctx.createLinearGradient(0, padT, 0, padT + chartH);
        gradient.addColorStop(0,   'rgba(79, 70, 229, 0.3)');
        gradient.addColorStop(1,   'rgba(79, 70, 229, 0.0)');

        ctx.beginPath();
        sorted.forEach((m, i) => {
            const x = padL + i * step;
            const y = padT + chartH * (1 - scores[i] / maxScore);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        });
        ctx.lineTo(padL + (sorted.length - 1) * step, padT + chartH);
        ctx.lineTo(padL, padT + chartH);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.strokeStyle = '#4f46e5';
        ctx.lineWidth   = 2.5;
        ctx.lineJoin    = 'round';
        sorted.forEach((m, i) => {
            const x = padL + i * step;
            const y = padT + chartH * (1 - scores[i] / maxScore);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        });
        ctx.stroke();

        sorted.forEach((m, i) => {
            const x = padL + i * step;
            const y = padT + chartH * (1 - scores[i] / maxScore);
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle   = '#fff';
            ctx.strokeStyle = '#4f46e5';
            ctx.lineWidth   = 2;
            ctx.fill();
            ctx.stroke();
        });

        ctx.fillStyle  = '#94a3b8';
        ctx.font       = '10px Inter, sans-serif';
        ctx.textAlign  = 'center';
        sorted.forEach((m, i) => {
            const x   = padL + i * step;
            const lbl = m.metricDate?.slice(5); // MM-DD
            ctx.fillText(lbl, x, H - 10);
        });

    }, [metrics]);

    if (!metrics || metrics.length === 0) {
        return (
            <div className="card">
                <div className="card-header">
                    <i className="bi bi-graph-up me-2 text-primary" />
                    Productivity Trend
                </div>
                <div className="card-body text-center text-muted py-5">
                    <i className="bi bi-bar-chart d-block fs-2 mb-2
                       opacity-25" />
                    No data to display yet
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <div className="card-header d-flex justify-content-between
                            align-items-center">
                <span>
                    <i className="bi bi-graph-up me-2 text-primary" />
                    Productivity Trend
                    <small className="text-muted ms-2">
                        (last {Math.min(metrics.length, 10)} entries)
                    </small>
                </span>
                <div className="d-flex align-items-center gap-2">
                    <div style={{ width: 12, height: 12,
                                  borderRadius: 2,
                                  background: '#4f46e5' }} />
                    <small className="text-muted">Score</small>
                </div>
            </div>
            <div className="card-body">
                <canvas
                    ref={canvasRef}
                    style={{ width: '100%', height: 220, display: 'block' }}
                />
            </div>
        </div>
    );
};

export default ProductivityChart;