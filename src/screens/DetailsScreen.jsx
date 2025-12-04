import React from 'react';

function PollutantCard({ label, value, unit, description }) {
    return (
        <div className="card" style={{ marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{label}</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginTop: '4px' }}>
                    {value !== null ? value : '--'} <span style={{ fontSize: '0.8rem', fontWeight: 'normal' }}>{unit}</span>
                </div>
            </div>
            <div style={{ maxWidth: '50%', textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {description}
            </div>
        </div>
    );
}

export default function DetailsScreen({ data }) {
    if (!data) return null;

    return (
        <div className="animate-fade-in" style={{ padding: '20px', paddingBottom: '80px' }}>
            <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>Pollutants</h2>

            <PollutantCard
                label="PM2.5"
                value={data.pm25}
                unit="µg/m³"
                description="Fine particles. Can penetrate deep into lungs."
            />
            <PollutantCard
                label="PM10"
                value={data.pm10}
                unit="µg/m³"
                description="Inhalable particles. Irritates eyes and throat."
            />
            <PollutantCard
                label="NO2"
                value={data.no2}
                unit="ppm"
                description="Nitrogen Dioxide. From traffic emissions."
            />
            <PollutantCard
                label="O3"
                value={data.o3}
                unit="ppm"
                description="Ozone. Respiratory irritant."
            />

            <div className="card" style={{ marginTop: '20px', padding: '20px' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '10px' }}>Health Advice</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                    High levels of PM2.5 are the primary concern in Almaty.
                    {data.pm25 > 35 ? ' Current levels are elevated. Consider wearing a mask if sensitive.' : ' Current levels are acceptable.'}
                </p>
            </div>
        </div>
    );
}
