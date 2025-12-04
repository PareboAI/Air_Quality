import React from 'react';
import { Home, BarChart2, Home as HomeIcon, Settings } from 'lucide-react';

export default function Navigation({ currentScreen, onScreenChange }) {
    const navItems = [
        { id: 'main', label: 'Now', icon: Home },
        { id: 'alerts', label: 'Alerts', icon: Settings },
    ];

    return (
        <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'var(--card-bg)',
            padding: '12px 0',
            paddingBottom: 'max(12px, env(safe-area-inset-bottom))',
            display: 'flex',
            justifyContent: 'space-around',
            borderTop: '1px solid #333',
            zIndex: 100
        }}>
            {navItems.map(item => {
                const isActive = currentScreen === item.id;
                const Icon = item.icon;
                return (
                    <button
                        key={item.id}
                        onClick={() => onScreenChange(item.id)}
                        style={{
                            background: 'none',
                            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            fontSize: '0.75rem',
                            gap: '4px',
                            padding: '8px 16px',
                            transition: 'color 0.2s ease'
                        }}
                    >
                        <Icon size={24} color={isActive ? 'var(--text-primary)' : 'var(--text-secondary)'} />
                        {item.label}
                    </button>
                );
            })}
        </div>
    );
}
