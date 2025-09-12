import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";

// Configuration
const API_CONFIG = {
  BASE_URL: "https://backendairquality.onrender.com",
  TIMEOUT: 15000,
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000,
};

// Create axios instance with improved configuration
const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Enhanced request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Enhanced response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} for ${response.config.url}`);
    return response;
  },
  (error) => {
    const { response, code, message } = error;

    // Network errors
    if (code === "ECONNABORTED") {
      throw new Error(
        "Request timeout. Please check your connection and try again."
      );
    }

    if (!response) {
      throw new Error("Network error. Please check your internet connection.");
    }

    // HTTP errors with specific messages
    const errorMessages = {
      400: "Invalid request. Please check your input.",
      401: "Authentication required.",
      403: "Access denied.",
      404: "City not found. Please try a different city.",
      429: "Too many requests. Please wait a moment.",
      500: "Server error. Please try again later.",
      502: "Service temporarily unavailable.",
      503: "Service maintenance. Please try again later.",
    };

    const errorMessage =
      errorMessages[response.status] ||
      response.data?.message ||
      `Request failed with status ${response.status}`;

    throw new Error(errorMessage);
  }
);

// Validation functions
export const validateCityName = (city) => {
  if (!city || typeof city !== "string") {
    return { isValid: false, error: "City name is required" };
  }

  const trimmed = city.trim();

  if (trimmed.length < 2) {
    return { isValid: false, error: "City name too short" };
  }

  if (trimmed.length > 50) {
    return { isValid: false, error: "City name too long" };
  }

  const cityPattern = /^[a-zA-Z\s\-'\.]+$/;
  if (!cityPattern.test(trimmed)) {
    return { isValid: false, error: "Invalid characters in city name" };
  }

  return { isValid: true, city: trimmed };
};

// API functions with improved error handling
const fetchAQI = async (city) => {
  const validation = validateCityName(city);
  if (!validation.isValid) {
    throw new Error(validation.error);
  }

  try {
    const { data } = await api.post("/predict", {
      city: validation.city,
    });

    // Validate response structure
    if (!data || typeof data !== "object") {
      throw new Error("Invalid response format");
    }

    if (!data.overall_daily_aqi || !Array.isArray(data.overall_daily_aqi)) {
      throw new Error("Missing AQI data in response");
    }

    if (!data.predictions || typeof data.predictions !== "object") {
      throw new Error("Missing predictions data in response");
    }

    return {
      ...data,
      fetchedAt: new Date().toISOString(),
      city: validation.city,
    };
  } catch (error) {
    console.error(`fetchAQI error for ${city}:`, error);
    throw error;
  }
};

const fetchWeatherForecast = async (city) => {
  const validation = validateCityName(city);
  if (!validation.isValid) {
    throw new Error(validation.error);
  }

  try {
    const { data } = await api.post("/weather", {
      city: validation.city,
    });

    if (!data || !data.forecast || !Array.isArray(data.forecast)) {
      throw new Error("Invalid weather response format");
    }

    return {
      ...data,
      fetchedAt: new Date().toISOString(),
      city: validation.city,
    };
  } catch (error) {
    console.error(`fetchWeatherForecast error for ${city}:`, error);
    throw error;
  }
};

// Custom hooks with improved error handling and caching
export const useAqiMutation = () => {
  return useMutation({
    mutationFn: fetchAQI,
    retry: (failureCount, error) => {
      // Don't retry validation errors or 4xx errors
      if (
        error.message.includes("Invalid") ||
        error.message.includes("not found")
      ) {
        return false;
      }
      return failureCount < API_CONFIG.MAX_RETRIES;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    onError: (error, variables) => {
      console.error(`AQI fetch failed for ${variables}:`, error.message);
    },
    onSuccess: (data) => {
      console.log(`AQI data fetched successfully for: ${data.city}`);
    },
  });
};

export const useWeatherForecastMutation = () => {
  return useMutation({
    mutationFn: fetchWeatherForecast,
    retry: (failureCount, error) => {
      if (
        error.message.includes("Invalid") ||
        error.message.includes("not found")
      ) {
        return false;
      }
      return failureCount < API_CONFIG.MAX_RETRIES;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    onError: (error, variables) => {
      console.error(`Weather fetch failed for ${variables}:`, error.message);
    },
    onSuccess: (data) => {
      console.log(`Weather data fetched successfully for: ${data.city}`);
    },
  });
};

// Enhanced query hooks with better caching
export const useAqiQuery = (city, enabled = true) => {
  return useQuery({
    queryKey: ["aqi", city?.toLowerCase()?.trim()],
    queryFn: () => fetchAQI(city),
    enabled: enabled && !!city && validateCityName(city).isValid,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 30 * 60 * 1000, // 30 minutes
    retry: (failureCount, error) => {
      if (
        error.message.includes("Invalid") ||
        error.message.includes("not found")
      ) {
        return false;
      }
      return failureCount < 2;
    },
    retryDelay: 2000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });
};

export const useWeatherQuery = (city, enabled = true) => {
  return useQuery({
    queryKey: ["weather", city?.toLowerCase()?.trim()],
    queryFn: () => fetchWeatherForecast(city),
    enabled: enabled && !!city && validateCityName(city).isValid,
    staleTime: 10 * 60 * 1000, // 10 minutes
    cacheTime: 30 * 60 * 1000, // 30 minutes
    retry: (failureCount, error) => {
      if (
        error.message.includes("Invalid") ||
        error.message.includes("not found")
      ) {
        return false;
      }
      return failureCount < 2;
    },
    retryDelay: 2000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });
};

// Utility functions
export const isValidCityName = (city) => validateCityName(city).isValid;

export const DEFAULT_CITIES = [
  "Delhi",
  "Mumbai",
  "Bangalore",
  "Chennai",
  "Kolkata",
  "Hyderabad",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Nagpur",
  "Indore",
  "Bhopal",
  "Visakhapatnam",
];

export default api;
