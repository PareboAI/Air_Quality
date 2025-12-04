import React from 'react';
import GlowingCircle from '../components/GlowingCircle';
import { RefreshCw } from 'lucide-react';
import { getHealthRecommendations } from '../utils/aqiHelpers';

// Helper function for AQI range
function getAQIRange(aqi) {
    if (aqi <= 50) return "0-50";
    if (aqi <= 100) return "51-100";
    if (aqi <= 150) return "101-150";
    if (aqi <= 200) return "151-200";
    if (aqi <= 300) return "201-300";
    return "301+";
}

export default function MainScreen({ data, loading, error, onRefresh, city, onCityChange }) {
    if (loading) {
        return (
            <div className="flex-center" style={{ height: '100vh', flexDirection: 'column' }}>
                <RefreshCw className="animate-spin" size={32} />
                <p style={{ marginTop: '10px' }}>Checking air quality...</p>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="flex-center" style={{ height: '100vh', flexDirection: 'column', padding: '20px', textAlign: 'center' }}>
                <p style={{ marginBottom: '20px', fontSize: '1.2rem' }}>Data not available</p>
                <button
                    onClick={onRefresh}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#333',
                        color: '#fff',
                        borderRadius: '20px'
                    }}
                >
                    Try Again
                </button>
            </div>
        );
    }

    const { aqi, category, advice } = data;

    return (
        <div className="animate-fade-in" style={{ padding: '20px', paddingBottom: '80px' }}>
            {/* Header */}
            <div style={{ marginBottom: '20px' }}>
                <h1 style={{ fontSize: '1.2rem', fontWeight: '600' }}>Almaty Air Companion</h1>
            </div>

            {/* Circle */}
            <GlowingCircle
                aqi={aqi}
                label={category.label}
                color={category.color}
                subLabel="Outdoor air quality – Almaty"
            />

            {/* AQI Explanation */}
            <div className="card" style={{ marginBottom: '16px', padding: '16px' }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '8px' }}>What is AQI?</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '8px' }}>
                    The Air Quality Index (AQI) is a number from 0 to 500 that tells you how clean or polluted the air is.
                    Higher numbers mean worse air quality and greater health concerns.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
                    <div style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: category.color
                    }}></div>
                    <span style={{ fontWeight: '600' }}>{category.label}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>({getAQIRange(aqi)})</span>
                </div>
            </div>

            {/* Health Recommendations */}
            <div className="card" style={{ marginBottom: '20px', padding: '16px' }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '8px' }}>Health Recommendations</h3>
                <p style={{ fontSize: '0.85rem', lineHeight: '1.5', marginBottom: '12px' }}>
                    {getHealthRecommendations(aqi).general}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {getHealthRecommendations(aqi).actions.map((action, index) => (
                        <div
                            key={index}
                            style={{
                                fontSize: '0.8rem',
                                color: 'var(--text-secondary)',
                                paddingLeft: '4px',
                                lineHeight: '1.4'
                            }}
                        >
                            {action}
                        </div>
                    ))}
                </div>
            </div>

            {/* Pollutant Details */}
            <div style={{ marginTop: '20px' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '12px', fontWeight: '600' }}>Pollutant Details</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div className="card" style={{ padding: '12px' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>PM2.5</div>
                        <div style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '4px' }}>
                            {data.pm25 !== null ? data.pm25 : '--'}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '2px' }}>µg/m³</div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: '1.3' }}>
                            Fine particles that penetrate deep into lungs
                        </div>
                    </div>
                    <div className="card" style={{ padding: '12px' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>PM10</div>
                        <div style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '4px' }}>
                            {data.pm10 !== null ? data.pm10 : '--'}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '2px' }}>µg/m³</div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: '1.3' }}>
                            Dust particles that irritate eyes and throat
                        </div>
                    </div>
                    <div className="card" style={{ padding: '12px' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>NO2</div>
                        <div style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '4px' }}>
                            {data.no2 !== null ? data.no2 : '--'}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '2px' }}>ppb</div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: '1.3' }}>
                            Traffic pollution from cars and trucks
                        </div>
                    </div>
                    <div className="card" style={{ padding: '12px' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>O3</div>
                        <div style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '4px' }}>
                            {data.o3 !== null ? data.o3 : '--'}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '2px' }}>ppb</div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: '1.3' }}>
                            Ground-level ozone, worse in summer
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '30px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                Last update: {new Date(data.timestamp).toLocaleTimeString()}
                <button onClick={onRefresh} style={{ background: 'none', color: 'inherit' }}>
                    <RefreshCw size={14} />
                </button>
            </div>
        </div>
    );
}
