import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';

export default function IndoorScreen({ outdoorData }) {
    const [feeling, setFeeling] = useState(storage.getIndoorFeeling());

    const handleFeelingChange = (newFeeling) => {
        setFeeling(newFeeling);
        storage.setIndoorFeeling(newFeeling);
    };

    const getRecommendation = () => {
        const outdoorBad = outdoorData && outdoorData.aqi > 100;
        if (feeling === 'Stuffy/Smoky' && !outdoorBad) {
            return "It's safe to open windows for 15-20 mins to freshen up the room.";
        }
        if (outdoorBad) {
            return "Outdoor air is poor. Keep windows closed. Use an air purifier if available.";
        }
        return "Indoor and outdoor conditions seem okay.";
    };

    const options = [
        { value: 'Feels fresh', color: '#32cd32' },
        { value: 'OK', color: '#fdd835' },
        { value: 'Stuffy/Smoky', color: '#e53935' }
    ];

    const activeColor = options.find(o => o.value === feeling)?.color || '#fff';

    return (
        <div className="animate-fade-in" style={{ padding: '20px', paddingBottom: '80px', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '30px', fontSize: '1.5rem' }}>My Room</h2>

            {/* Mini Glowing Circle */}
            <div className="flex-center" style={{ marginBottom: '40px' }}>
                <div
                    className="flex-center"
                    style={{
                        width: '180px',
                        height: '180px',
                        borderRadius: '50%',
                        border: `3px solid ${activeColor}`,
                        boxShadow: `0 0 20px ${activeColor}`,
                        color: activeColor,
                        flexDirection: 'column'
                    }}
                >
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{feeling}</div>
                    <div style={{ fontSize: '0.8rem', marginTop: '5px', opacity: 0.8 }}>Indoor</div>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
                {options.map(opt => (
                    <button
                        key={opt.value}
                        onClick={() => handleFeelingChange(opt.value)}
                        style={{
                            padding: '16px',
                            backgroundColor: feeling === opt.value ? 'rgba(255,255,255,0.1)' : 'var(--card-bg)',
                            border: `1px solid ${feeling === opt.value ? opt.color : 'transparent'}`,
                            borderRadius: '16px',
                            color: '#fff',
                            fontSize: '1rem'
                        }}
                    >
                        {opt.value}
                    </button>
                ))}
            </div>

            <div className="card">
                <h3 style={{ fontSize: '1rem', marginBottom: '10px' }}>Recommendation</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {getRecommendation()}
                </p>
            </div>
        </div>
    );
}
