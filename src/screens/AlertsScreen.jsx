import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';

export default function AlertsScreen() {
    const [household, setHousehold] = useState(storage.getHousehold());
    const [alertsEnabled, setAlertsEnabled] = useState(storage.getAlertsEnabled());
    const [thresholds, setThresholds] = useState(storage.getThresholds());

    const handleHouseholdChange = (key) => {
        const newProfile = { ...household, [key]: !household[key] };
        setHousehold(newProfile);
        storage.setHousehold(newProfile);
    };

    const handleThresholdChange = (key, value) => {
        const newThresholds = { ...thresholds, [key]: parseInt(value) };
        setThresholds(newThresholds);
        storage.setThresholds(newThresholds);
    };

    const toggleAlerts = () => {
        const newVal = !alertsEnabled;
        setAlertsEnabled(newVal);
        storage.setAlertsEnabled(newVal);
    };

    return (
        <div className="animate-fade-in" style={{ padding: '20px', paddingBottom: '80px' }}>
            <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>Alerts & Family</h2>

            <div className="card" style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <h3 style={{ fontSize: '1.1rem' }}>Enable Health Alerts</h3>
                    <input
                        type="checkbox"
                        checked={alertsEnabled}
                        onChange={toggleAlerts}
                        style={{ transform: 'scale(1.5)' }}
                    />
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Receive notifications when air quality drops below safe levels for your household.
                </p>
            </div>

            <h3 style={{ marginBottom: '10px', marginTop: '20px' }}>Household Profile</h3>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                    { key: 'children', label: 'Children in household' },
                    { key: 'olderAdults', label: 'Older adults' },
                    { key: 'pregnant', label: 'Pregnant person' },
                    { key: 'asthma', label: 'Asthma or lung disease' },
                    { key: 'heart', label: 'Heart disease' }
                ].map(item => (
                    <label key={item.key} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input
                            type="checkbox"
                            checked={household[item.key]}
                            onChange={() => handleHouseholdChange(item.key)}
                            style={{ transform: 'scale(1.2)' }}
                        />
                        <span>{item.label}</span>
                    </label>
                ))}
            </div>

            <h3 style={{ marginBottom: '10px', marginTop: '20px' }}>Alert Thresholds (AQI)</h3>
            <div className="card">
                <div style={{ marginBottom: '15px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                        <label>Sensitive Groups</label>
                        <span>{thresholds.sensitive}</span>
                    </div>
                    <input
                        type="range" min="50" max="200"
                        value={thresholds.sensitive}
                        onChange={(e) => handleThresholdChange('sensitive', e.target.value)}
                        style={{ width: '100%' }}
                    />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                        <label>Older Adults</label>
                        <span>{thresholds.older}</span>
                    </div>
                    <input
                        type="range" min="50" max="250"
                        value={thresholds.older}
                        onChange={(e) => handleThresholdChange('older', e.target.value)}
                        style={{ width: '100%' }}
                    />
                </div>
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                        <label>General Population</label>
                        <span>{thresholds.general}</span>
                    </div>
                    <input
                        type="range" min="100" max="300"
                        value={thresholds.general}
                        onChange={(e) => handleThresholdChange('general', e.target.value)}
                        style={{ width: '100%' }}
                    />
                </div>
            </div>
        </div>
    );
}
