import React, { useState, useEffect, useCallback } from 'react';
import Navigation from './components/Navigation';
import ParticleBackground from './components/ParticleBackground';
import MainScreen from './screens/MainScreen';
import AlertsScreen from './screens/AlertsScreen';
import { fetchAirQuality, getAQICategory } from './services/api';
import { storage } from './services/storage';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('main');
  const [city, setCity] = useState(storage.getCity());
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchAirQuality(city);
      if (result) {
        const category = getAQICategory(result.aqi);
        setData({ ...result, category });
        checkAlerts(result.aqi);
      } else {
        setError('No data');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [city]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCityChange = (newCity) => {
    setCity(newCity);
    storage.setCity(newCity);
  };

  const checkAlerts = (aqi) => {
    if (!storage.getAlertsEnabled()) return;

    const household = storage.getHousehold();
    const thresholds = storage.getThresholds();
    let alertMessage = '';

    // Check sensitive groups
    const hasSensitive = household.children || household.pregnant || household.asthma || household.heart;
    if (hasSensitive && aqi > thresholds.sensitive) {
      alertMessage = `AQI is ${aqi}. Sensitive groups should limit outdoor exposure.`;
    } else if (household.olderAdults && aqi > thresholds.older) {
      alertMessage = `AQI is ${aqi}. Older adults should stay indoors.`;
    } else if (aqi > thresholds.general) {
      alertMessage = `AQI is ${aqi}. Unhealthy for everyone.`;
    }

    if (alertMessage) {
      // In a real app, use Notification API or Push.
      // Here we simulate with a toast or just log it. 
      // Since we are in a browser, we can try Notification API if permission granted.
      if (Notification.permission === 'granted') {
        new Notification('Air Quality Alert', { body: alertMessage });
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            new Notification('Air Quality Alert', { body: alertMessage });
          }
        });
      }
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'main':
        return <MainScreen
          data={data}
          loading={loading}
          error={error}
          onRefresh={loadData}
          city={city}
          onCityChange={handleCityChange}
        />;
      case 'alerts':
        return <AlertsScreen />;
      default:
        return <MainScreen data={data} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>
      {data && <ParticleBackground aqi={data.aqi} categoryColor={data.category?.color} />}
      {renderScreen()}
      <Navigation currentScreen={currentScreen} onScreenChange={setCurrentScreen} />
    </div>
  );
}
