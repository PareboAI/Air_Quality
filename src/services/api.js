export const API_CONFIG = {
  ALMATY_AIR_URL: 'https://api.air.org.kz/api',
};

// Helper to calculate AQI from PM2.5 (US EPA standard)
function calculateAQI(pm25) {
  const c = pm25;
  let aqi = 0;
  if (c <= 12.0) {
    aqi = ((50 - 0) / (12.0 - 0)) * (c - 0) + 0;
  } else if (c <= 35.4) {
    aqi = ((100 - 51) / (35.4 - 12.1)) * (c - 12.1) + 51;
  } else if (c <= 55.4) {
    aqi = ((150 - 101) / (55.4 - 35.5)) * (c - 35.5) + 101;
  } else if (c <= 150.4) {
    aqi = ((200 - 151) / (150.4 - 55.5)) * (c - 55.5) + 151;
  } else if (c <= 250.4) {
    aqi = ((300 - 201) / (250.4 - 150.5)) * (c - 150.5) + 201;
  } else if (c <= 350.4) {
    aqi = ((400 - 301) / (350.4 - 250.5)) * (c - 250.5) + 301;
  } else {
    aqi = ((500 - 401) / (500.4 - 350.5)) * (c - 350.5) + 401;
  }
  return Math.round(aqi);
}

export async function fetchAirQuality(city = 'Almaty') {
  try {
    // Fetch latest data from all endpoints in parallel
    const [pm25Response, pm10Response, no2Response] = await Promise.all([
      fetch(`${API_CONFIG.ALMATY_AIR_URL}/pm25/hourly/latest`),
      fetch(`${API_CONFIG.ALMATY_AIR_URL}/pm10/hourly/latest`),
      fetch(`${API_CONFIG.ALMATY_AIR_URL}/no2/hourly/latest`)
    ]);

    if (!pm25Response.ok) {
      throw new Error('Failed to fetch PM2.5 data');
    }

    const pm25Data = await pm25Response.json();
    const pm10Data = pm10Response.ok ? await pm10Response.json() : [];
    const no2Data = no2Response.ok ? await no2Response.json() : [];

    // Calculate city-wide averages from all stations
    const validPM25 = pm25Data.filter(d => d.pm25 !== null && d.pm25 > 0);
    const validPM10 = pm10Data.filter(d => d.pm10 !== null && d.pm10 > 0);
    const validNO2 = no2Data.filter(d => d.no2 !== null && d.no2 > 0);

    const avgPM25 = validPM25.length > 0
      ? validPM25.reduce((sum, d) => sum + d.pm25, 0) / validPM25.length
      : null;

    const avgPM10 = validPM10.length > 0
      ? validPM10.reduce((sum, d) => sum + d.pm10, 0) / validPM10.length
      : null;

    const avgNO2 = validNO2.length > 0
      ? validNO2.reduce((sum, d) => sum + d.no2, 0) / validNO2.length
      : null;

    // Calculate AQI from PM2.5
    const aqi = avgPM25 ? calculateAQI(avgPM25) : 0;

    // Get the most recent timestamp
    const latestTimestamp = pm25Data.length > 0 ? pm25Data[0].datetime : new Date().toISOString();

    return {
      city: 'Almaty, Kazakhstan',
      aqi,
      pm25: avgPM25 ? Math.round(avgPM25) : null,
      pm10: avgPM10 ? Math.round(avgPM10) : null,
      no2: avgNO2 ? Math.round(avgNO2) : null,
      o3: null, // Not available in this API
      timestamp: latestTimestamp,
      source: 'Almaty Air Initiative (api.air.org.kz)',
      stationCount: validPM25.length
    };
  } catch (error) {
    console.error('Almaty Air API error:', error);

    // Fallback: Return null to indicate error
    throw error;
  }
}

export function getAQICategory(aqi) {
  if (aqi <= 50) return { label: 'Good', color: 'var(--accent-green)', advice: 'Air quality is good. Enjoy outdoor activities!' };
  if (aqi <= 100) return { label: 'Moderate', color: 'var(--accent-yellow)', advice: 'Air quality is acceptable. Unusually sensitive people should consider limiting prolonged outdoor exertion.' };
  if (aqi <= 150) return { label: 'Unhealthy for Sensitive Groups', color: 'var(--accent-orange)', advice: 'Sensitive groups (children, elderly, people with respiratory conditions) should reduce outdoor exertion.' };
  if (aqi <= 200) return { label: 'Unhealthy', color: 'var(--accent-red)', advice: 'Everyone should reduce outdoor exertion. Sensitive groups should avoid going outside.' };
  if (aqi <= 300) return { label: 'Very Unhealthy', color: 'var(--accent-purple)', advice: 'Health alert: everyone may experience health effects. Avoid outdoor activities.' };
  return { label: 'Hazardous', color: 'var(--accent-maroon)', advice: 'Health warning: everyone should avoid all outdoor exertion. Stay indoors with windows closed.' };
}
