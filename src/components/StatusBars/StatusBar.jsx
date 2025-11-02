const StatusBars = ({ pet, stateInfo }) => {
    //status bar configurations
    const statusBars = [
        {
            label: 'Hunger',
            value: 'pet.hunger',
            emoji: '🍲',
            color: '#e74c3c',
            gradient: 'linear-gradient(90deg, #e74c3c, #f39c12)'
        },
        {
            label: 'Happiness',
            value: 'pet.happiness',
            emoji: '😀',
            color: '#f39c12',
            gradient: 'linear-gradient(90deg, #f39c12, #f1c40f)'
        },
        {
            label: 'Energy',
            value: 'pet.energy',
            emoji: '🔋',
            color: '#3498db',
            gradient: 'linear-gradient(90deg, #3498db, #2ecc71)'
        },
        {
            label: 'Health',
            value: 'pet.health',
            emoji: '❤️',
            color: '#e91e63',
            gradient: 'linear-gradient(90deg, #e91e63, #9c27b0)'
        }
    ];

    const getStatusColor = (value) => {
        if (value > 70) return '#2ecc71';
        if (value > 40) return '#f39c12';
        return '#e74c3c';
    }

    const getStatusWarning = (label, value) => {
        if (value < 20) {
            return `⛔️ ${label} is critical low!!`;
        }
        if (value < 40) {
            return `⚠️ ${label} is getting low!!`;
        }
        return null;
    }

    return (
        <div className="status-bar">
            <h3 className="status-title">Pet Statu</h3>

            <div className="bars-container">
                {statusBars.map((status) => {
                    const warning = getStatusWarning(status.label, status.value);

                    return (
                        <div key={status.label} className="status-bar-item">
                            <div className="status-header">
                                <span className="status-emoji">{status.emoji}</span>
                                <span className="status-label">{status.label}</span>
                                <span className="status-value">{Math.round(status.value)}%</span>
                            </div>
                            <div className="satus-bar-container">
                                <div
                                    className="status-bar-background"
                                    style={{ background: 'rgba(255,255,255,0.2)' }}
                                >
                                    <div
                                        className="status-bar-fill"
                                        style={{
                                            width: `${status.value}%`,
                                            background: status.gradient,
                                            boxShadow: `0 0 10px ${getStatusColor(status.value)}`
                                        }}
                                    >
                                        <siv className="status-bar-shine"></siv>
                                    </div>
                                </div>
                            </div>
                            {warning && (
                                <div className="status-warning">{warning}</div>
                            )}
                        </div>
                    );
                })}
            </div>
            {/* overall status summery */}
            <div className="status-summary">
                <div className="summary-item">
                    <span className="summary-label">Overall State:</span>
                    <span className="summary-value">
                        {stateInfo.emoji} {stateInfo.name}
                    </span>
                </div>
                <div className="summary-item">
                    <span className="summary-label">Pet Type:</span>
                    <span className="summary-value">
                        {pet.characteristics.emoji} {pet.type}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default StatusBars;