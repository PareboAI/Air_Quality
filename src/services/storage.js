const KEYS = {
    CITY: 'kz_aq_city',
    HOUSEHOLD: 'kz_aq_household',
    ALERTS_ENABLED: 'kz_aq_alerts_enabled',
    THRESHOLDS: 'kz_aq_thresholds',
    INDOOR_FEELING: 'kz_aq_indoor_feeling'
};

export const storage = {
    getCity: () => localStorage.getItem(KEYS.CITY) || 'Almaty',
    setCity: (city) => localStorage.setItem(KEYS.CITY, city),

    getHousehold: () => {
        const data = localStorage.getItem(KEYS.HOUSEHOLD);
        return data ? JSON.parse(data) : {
            children: false,
            olderAdults: false,
            pregnant: false,
            asthma: false,
            heart: false
        };
    },
    setHousehold: (profile) => localStorage.setItem(KEYS.HOUSEHOLD, JSON.stringify(profile)),

    getAlertsEnabled: () => {
        const val = localStorage.getItem(KEYS.ALERTS_ENABLED);
        return val === null ? true : val === 'true';
    },
    setAlertsEnabled: (enabled) => localStorage.setItem(KEYS.ALERTS_ENABLED, String(enabled)),

    getThresholds: () => {
        const data = localStorage.getItem(KEYS.THRESHOLDS);
        return data ? JSON.parse(data) : {
            sensitive: 75,
            older: 100,
            general: 150
        };
    },
    setThresholds: (thresholds) => localStorage.setItem(KEYS.THRESHOLDS, JSON.stringify(thresholds)),

    getIndoorFeeling: () => localStorage.getItem(KEYS.INDOOR_FEELING) || 'OK',
    setIndoorFeeling: (feeling) => localStorage.setItem(KEYS.INDOOR_FEELING, feeling)
};
