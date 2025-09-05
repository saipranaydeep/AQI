// data.jsx - Utility functions for AQI application

// AQI Quality levels configuration
const AQI_QUALITY_LEVELS = {
  Good: {
    color: "#10b981",
    backgroundColor: "#d1fae5",
    range: "0-50",
    description:
      "Air quality is considered satisfactory, and air pollution poses little or no risk.",
  },
  Satisfactory: {
    color: "#22c55e",
    backgroundColor: "#dcfce7",
    range: "51-100",
    description:
      "Air quality is acceptable for most people. However, sensitive individuals may experience minor breathing discomfort.",
  },
  Moderate: {
    color: "#f59e0b",
    backgroundColor: "#fef3c7",
    range: "51-100",
    description: "Air quality is acceptable for most people.",
  },
  "Moderately Polluted": {
    color: "#f97316",
    backgroundColor: "#fed7aa",
    range: "101-200",
    description:
      "Members of sensitive groups may experience health effects. The general public is not likely to be affected.",
  },
  Poor: {
    color: "#ef4444",
    backgroundColor: "#fecaca",
    range: "201-300",
    description:
      "Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.",
  },
  "Very Poor": {
    color: "#dc2626",
    backgroundColor: "#fee2e2",
    range: "301-400",
    description:
      "Health warnings of emergency conditions. The entire population is more likely to be affected.",
  },
  Severe: {
    color: "#7c2d12",
    backgroundColor: "#fed7d7",
    range: "401-500",
    description:
      "Health alert: everyone may experience more serious health effects.",
  },
  Hazardous: {
    color: "#7c2d12",
    backgroundColor: "#fed7d7",
    range: "500+",
    description:
      "Health warnings of emergency conditions. The entire population is at risk.",
  },
  Unhealthy: {
    color: "#ef4444",
    backgroundColor: "#fecaca",
    range: "151-200",
    description:
      "Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.",
  },
  "Unhealthy for Sensitive Groups": {
    color: "#f97316",
    backgroundColor: "#fed7aa",
    range: "101-150",
    description: "Members of sensitive groups may experience health effects.",
  },
};

// Trend indicators configuration
const TREND_INDICATORS = {
  increasing: {
    color: "#ef4444",
    icon: "trending-up",
    description: "Air quality is getting worse",
  },
  decreasing: {
    color: "#10b981",
    icon: "trending-down",
    description: "Air quality is improving",
  },
  stable: {
    color: "#6b7280",
    icon: "minus",
    description: "Air quality is stable",
  },
  improving: {
    color: "#10b981",
    icon: "arrow-down-circle",
    description: "Air quality is improving",
  },
  worsening: {
    color: "#ef4444",
    icon: "arrow-up-circle",
    description: "Air quality is deteriorating",
  },
};

// Default fallback values
const DEFAULT_QUALITY_INFO = {
  color: "#6b7280",
  backgroundColor: "#f3f4f6",
  range: "N/A",
  description: "Air quality information unavailable",
};

const DEFAULT_TREND_INFO = {
  color: "#6b7280",
  icon: "minus",
  description: "Trend information unavailable",
};

/**
 * Get quality information for AQI level
 * @param {string} level - The AQI level (e.g., "Good", "Moderate", "Poor")
 * @returns {object} Quality info with color, backgroundColor, range, and description
 */
export const getQualityInfo = (level) => {
  if (!level || typeof level !== "string") {
    console.warn("getQualityInfo: Invalid level provided:", level);
    return DEFAULT_QUALITY_INFO;
  }

  // Normalize the level string (trim and handle case variations)
  const normalizedLevel = level.trim();

  // Direct match first
  if (AQI_QUALITY_LEVELS[normalizedLevel]) {
    return AQI_QUALITY_LEVELS[normalizedLevel];
  }

  // Case-insensitive fallback
  const levelKey = Object.keys(AQI_QUALITY_LEVELS).find(
    (key) => key.toLowerCase() === normalizedLevel.toLowerCase()
  );

  if (levelKey) {
    return AQI_QUALITY_LEVELS[levelKey];
  }

  // Handle common variations and aliases
  const levelAliases = {
    excellent: "Good",
    fair: "Moderate",
    "unhealthy for sensitive": "Unhealthy for Sensitive Groups",
    "very unhealthy": "Very Poor",
    hazardous: "Hazardous",
  };

  const alias = levelAliases[normalizedLevel.toLowerCase()];
  if (alias && AQI_QUALITY_LEVELS[alias]) {
    return AQI_QUALITY_LEVELS[alias];
  }

  // Log unknown levels for debugging
  console.warn(`getQualityInfo: Unknown AQI level "${level}". Using default.`);
  return DEFAULT_QUALITY_INFO;
};

/**
 * Get trend information for AQI trend
 * @param {string} trend - The trend indicator (e.g., "increasing", "stable", "decreasing")
 * @returns {object} Trend info with color, icon, and description
 */
export const getTrendInfo = (trend) => {
  if (!trend || typeof trend !== "string") {
    console.warn("getTrendInfo: Invalid trend provided:", trend);
    return DEFAULT_TREND_INFO;
  }

  const normalizedTrend = trend.trim().toLowerCase();

  // Direct match
  if (TREND_INDICATORS[normalizedTrend]) {
    return TREND_INDICATORS[normalizedTrend];
  }

  // Handle variations and aliases
  const trendAliases = {
    up: "increasing",
    down: "decreasing",
    rising: "increasing",
    falling: "decreasing",
    unchanged: "stable",
    constant: "stable",
    better: "improving",
    worse: "worsening",
    "+": "increasing",
    "-": "decreasing",
    "=": "stable",
  };

  const alias = trendAliases[normalizedTrend];
  if (alias && TREND_INDICATORS[alias]) {
    return TREND_INDICATORS[alias];
  }

  console.warn(`getTrendInfo: Unknown trend "${trend}". Using default.`);
  return DEFAULT_TREND_INFO;
};

/**
 * Get AQI level from numeric value
 * @param {number} aqiValue - The AQI numeric value
 * @returns {string} The AQI level name
 */
export const getAQILevelFromValue = (aqiValue) => {
  if (typeof aqiValue !== "number" || isNaN(aqiValue) || aqiValue < 0) {
    return "Unknown";
  }

  if (aqiValue <= 50) return "Good";
  if (aqiValue <= 100) return "Satisfactory";
  if (aqiValue <= 200) return "Moderately Polluted";
  if (aqiValue <= 300) return "Poor";
  if (aqiValue <= 400) return "Very Poor";
  return "Severe";
};

/**
 * Get color for AQI value directly
 * @param {number} aqiValue - The AQI numeric value
 * @returns {string} The color hex code
 */
export const getAQIColor = (aqiValue) => {
  const level = getAQILevelFromValue(aqiValue);
  return getQualityInfo(level).color;
};

/**
 * Validate if AQI level is valid
 * @param {string} level - The AQI level to validate
 * @returns {boolean} True if valid level
 */
export const isValidAQILevel = (level) => {
  if (!level || typeof level !== "string") return false;

  const normalizedLevel = level.trim();
  return Object.keys(AQI_QUALITY_LEVELS).some(
    (key) => key.toLowerCase() === normalizedLevel.toLowerCase()
  );
};

/**
 * Get all available AQI levels
 * @returns {array} Array of AQI level names
 */
export const getAllAQILevels = () => {
  return Object.keys(AQI_QUALITY_LEVELS);
};

/**
 * Get health recommendation based on AQI level
 * @param {string} level - The AQI level
 * @returns {object} Health recommendation with title and advice
 */
export const getHealthRecommendation = (level) => {
  const recommendations = {
    Good: {
      title: "Enjoy outdoor activities",
      advice:
        "Air quality is excellent. Perfect time for outdoor activities and exercise.",
    },
    Satisfactory: {
      title: "Generally safe for outdoor activities",
      advice:
        "Air quality is acceptable. Sensitive individuals should consider limiting prolonged outdoor exertion.",
    },
    Moderate: {
      title: "Limit prolonged outdoor exertion",
      advice:
        "Air quality is acceptable for most people. Sensitive groups should reduce outdoor activities.",
    },
    "Moderately Polluted": {
      title: "Reduce outdoor activities",
      advice:
        "Sensitive individuals should avoid outdoor activities. Others should limit prolonged outdoor exertion.",
    },
    Poor: {
      title: "Avoid outdoor activities",
      advice:
        "Everyone should reduce outdoor activities, especially prolonged exertion. Wear a mask if going outside.",
    },
    "Very Poor": {
      title: "Stay indoors",
      advice:
        "Avoid all outdoor activities. Keep windows closed and use air purifiers if available.",
    },
    Severe: {
      title: "Health emergency - stay indoors",
      advice:
        "Avoid all outdoor activities. Health alert for everyone. Seek medical attention if experiencing symptoms.",
    },
  };

  return (
    recommendations[level] || {
      title: "Exercise caution",
      advice:
        "Monitor air quality conditions and follow local health advisories.",
    }
  );
};

export default {
  getQualityInfo,
  getTrendInfo,
  getAQILevelFromValue,
  getAQIColor,
  isValidAQILevel,
  getAllAQILevels,
  getHealthRecommendation,
};
