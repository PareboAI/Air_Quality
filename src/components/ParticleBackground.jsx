import React, { useEffect, useState } from 'react';

export default function ParticleBackground({ aqi, categoryColor }) {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        // Generate particles based on AQI level - tripled for more immersive effect
        const particleCount = Math.min(Math.floor(aqi / 10) * 3 + 15, 90); // More particles = worse air quality

        const newParticles = Array.from({ length: particleCount }, (_, i) => ({
            id: i,
            size: Math.random() * 4 + 2, // 2-6px
            left: Math.random() * 100, // 0-100%
            duration: Math.random() * 15 + 10, // 10-25s
            delay: Math.random() * 5, // 0-5s delay
            drift: (Math.random() - 0.5) * 100, // -50px to 50px horizontal drift
        }));

        setParticles(newParticles);
    }, [aqi]);

    return (
        <div className="particles-container">
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className="particle"
                    style={{
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        left: `${particle.left}%`,
                        backgroundColor: categoryColor || 'rgba(255, 255, 255, 0.3)',
                        animationDuration: `${particle.duration}s`,
                        animationDelay: `${particle.delay}s`,
                        '--drift-x': `${particle.drift}px`,
                    }}
                />
            ))}
        </div>
    );
}
