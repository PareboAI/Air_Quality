import React from 'react';

export default function GlowingCircle({ aqi, label, color, subLabel }) {
    const style = {
        '--glow-color': color,
        borderColor: color,
        color: color
    };

    return (
        <div className="flex-center" style={{ flexDirection: 'column', marginTop: '40px', marginBottom: '40px' }}>
            <div
                className="circle-container flex-center animate-fade-in"
                style={{
                    width: 'min(260px, 70vw)',
                    height: 'min(260px, 70vw)',
                    borderRadius: '50%',
                    border: '4px solid',
                    ...style,
                    animation: 'pulse-glow 4s infinite ease-in-out'
                }}
            >
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 'clamp(2rem, 8vw, 3rem)', fontWeight: 'bold', color: '#fff' }}>{aqi}</div>
                    <div style={{ fontSize: 'clamp(0.8rem, 3vw, 1rem)', marginTop: '4px', color: '#fff', opacity: 0.8 }}>AQI</div>
                    <div style={{ fontSize: 'clamp(1rem, 4vw, 1.2rem)', marginTop: '10px', fontWeight: '600' }}>{label}</div>
                </div>
            </div>
            {subLabel && (
                <div style={{ marginTop: '20px', fontSize: 'clamp(0.8rem, 3vw, 0.9rem)', color: 'var(--text-secondary)', textAlign: 'center', padding: '0 20px' }}>
                    {subLabel}
                </div>
            )}
        </div>
    );
}
