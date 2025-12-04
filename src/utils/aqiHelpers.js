// Helper function to get detailed health recommendations based on AQI
export function getHealthRecommendations(aqi) {
    if (aqi <= 50) {
        return {
            general: "Air quality is excellent! Perfect day for outdoor activities.",
            actions: [
                "✓ Open windows to let fresh air in",
                "✓ Great time for outdoor exercise",
                "✓ No need for masks or air purifiers"
            ]
        };
    }

    if (aqi <= 100) {
        return {
            general: "Air quality is acceptable for most people.",
            actions: [
                "✓ Safe to open windows for ventilation",
                "✓ Outdoor activities are fine for most",
                "⚠ Sensitive people should watch for symptoms"
            ]
        };
    }

    if (aqi <= 150) {
        return {
            general: "Unhealthy for sensitive groups. Children, elderly, and people with respiratory conditions should take precautions.",
            actions: [
                "⚠ Limit prolonged outdoor activities",
                "⚠ Consider wearing a mask if sensitive",
                "⚠ Keep windows closed during peak hours",
                "✓ Use air purifier indoors if available"
            ]
        };
    }

    if (aqi <= 200) {
        return {
            general: "Unhealthy air quality. Everyone should reduce outdoor exposure.",
            actions: [
                "✗ Avoid prolonged outdoor activities",
                "✗ Keep windows closed",
                "✓ Wear N95/KN95 mask if going outside",
                "✓ Use air purifier indoors",
                "✓ Reduce physical exertion"
            ]
        };
    }

    if (aqi <= 300) {
        return {
            general: "Very unhealthy air. Serious health effects for everyone.",
            actions: [
                "✗ Stay indoors as much as possible",
                "✗ Keep all windows and doors closed",
                "✓ Wear N95/KN95 mask if you must go out",
                "✓ Use air purifier on high setting",
                "✗ Cancel outdoor plans and exercise"
            ]
        };
    }

    return {
        general: "Hazardous air quality! Health emergency conditions.",
        actions: [
            "✗ Do NOT go outside unless absolutely necessary",
            "✗ Keep windows and doors sealed",
            "✓ Wear N95/KN95 mask even for brief outdoor exposure",
            "✓ Run air purifiers continuously",
            "✗ Avoid all physical exertion",
            "⚠ Consider relocating if possible"
        ]
    };
}

export function getAQIExplanation(aqi) {
    const category = getAQICategory(aqi);
    return {
        category: category.label,
        color: category.color,
        range: getAQIRange(aqi),
        meaning: getAQIMeaning(aqi)
    };
}

function getAQIRange(aqi) {
    if (aqi <= 50) return "0-50";
    if (aqi <= 100) return "51-100";
    if (aqi <= 150) return "101-150";
    if (aqi <= 200) return "151-200";
    if (aqi <= 300) return "201-300";
    return "301+";
}

function getAQIMeaning(aqi) {
    if (aqi <= 50) return "Air quality is satisfactory, and air pollution poses little or no risk.";
    if (aqi <= 100) return "Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.";
    if (aqi <= 150) return "Members of sensitive groups may experience health effects. The general public is less likely to be affected.";
    if (aqi <= 200) return "Some members of the general public may experience health effects; members of sensitive groups may experience more serious health effects.";
    if (aqi <= 300) return "Health alert: The risk of health effects is increased for everyone.";
    return "Health warning of emergency conditions: everyone is more likely to be affected.";
}

export function getAQICategory(aqi) {
    if (aqi <= 50) return { label: 'Good', color: 'var(--accent-green)', advice: 'Air quality is good. Enjoy outdoor activities!' };
    if (aqi <= 100) return { label: 'Moderate', color: 'var(--accent-yellow)', advice: 'Air quality is acceptable. Unusually sensitive people should consider limiting prolonged outdoor exertion.' };
    if (aqi <= 150) return { label: 'Unhealthy for Sensitive Groups', color: 'var(--accent-orange)', advice: 'Sensitive groups (children, elderly, people with respiratory conditions) should reduce outdoor exertion.' };
    if (aqi <= 200) return { label: 'Unhealthy', color: 'var(--accent-red)', advice: 'Everyone should reduce outdoor exertion. Sensitive groups should avoid going outside.' };
    if (aqi <= 300) return { label: 'Very Unhealthy', color: 'var(--accent-purple)', advice: 'Health alert: everyone may experience health effects. Avoid outdoor activities.' };
    return { label: 'Hazardous', color: 'var(--accent-maroon)', advice: 'Health warning: everyone should avoid all outdoor exertion. Stay indoors with windows closed.' };
}
