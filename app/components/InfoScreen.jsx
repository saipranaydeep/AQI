import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, Text, View } from "react-native";
import { useAqiMutation, useWeatherForecastMutation } from "../api";
import AQIDetailsCard from "./AQIDetailsCard";
import CityAQIListItem from "./CityAQIListItem";
import QuickStats from "./QuickStats";

const InfoScreen = ({ pollutant }) => {
  const [aqiData, setAqiData] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [currentCity, setCurrentCity] = useState("Delhi");

  const aqiMutation = useAqiMutation();
  const weatherMutation = useWeatherForecastMutation();

  // Fetch data when component mounts or pollutant changes
  useEffect(() => {
    fetchData();
  }, [currentCity]);

  const fetchData = async () => {
    try {
      // Fetch AQI data
      const aqiResponse = await aqiMutation.mutateAsync(currentCity);
      setAqiData(aqiResponse);

      // Fetch weather data
      const weatherResponse = await weatherMutation.mutateAsync(currentCity);
      setWeatherData(weatherResponse);
    } catch (error) {
      console.error("Error fetching data:", error);
      Alert.alert(
        "Error",
        "Failed to fetch air quality data. Please try again.",
        [{ text: "OK" }]
      );
    }
  };

  // Show loading state
  if (
    aqiMutation.isPending ||
    weatherMutation.isPending ||
    !aqiData ||
    !weatherData
  ) {
    console.log(aqiData);
    console.log(weatherData);
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
        }}
      >
        <ActivityIndicator size="large" color="#667eea" />
        <Text
          style={{
            marginTop: 16,
            fontSize: 16,
            color: "#6b7280",
            textAlign: "center",
          }}
        >
          Fetching air quality data for {currentCity}...
        </Text>
      </View>
    );
  }

  // Transform API data to match component expectations
  const transformDataForAQI = () => {
    const today = aqiData.overall_daily_aqi[0];
    const todayPollutants = aqiData.today_pollutants;

    // Find specific pollutant values
    const pm25 = todayPollutants.find((p) => p.pollutant === "pm2_5");
    const pm10 = todayPollutants.find((p) => p.pollutant === "pm10");
    const no2 = todayPollutants.find((p) => p.pollutant === "no2");
    const so2 = todayPollutants.find((p) => p.pollutant === "so2");
    const co = todayPollutants.find((p) => p.pollutant === "co");
    const o3 = todayPollutants.find((p) => p.pollutant === "o3");
    console.log(weatherData);
    return {
      value: today.aqi,
      level: today.category,
      pm2_5: Math.round(pm25?.value || 0),
      pm10: Math.round(pm10?.value || 0),
      weather: weatherData.forecast.map((day, index) => ({
        /*
        "date": "2025-09-09",
      "day": "Today",
      "max_temp": 34.6,
      "max_wind_speed_kmh": 9.5,
      "min_temp": 27.0,
      "precipitation_mm": 0.1
      */
        date: day.date,
        day: day.day,
        max_temp: Math.round(day?.max_temp || 25),
        min_temp: Math.round(day?.min_temp || 20),
        condition: getWeatherCondition(day),
        // humidity: 65, // Default value as not in API response
        wind: Math.round(day?.max_wind_speed_kmh || 10),
        ppt: day.precipitation_mm,
        // uv: "Moderate", // Default value as not in API response
      })),
      aqiForecast: aqiData.overall_daily_aqi.slice(1, 7).map((day, index) => ({
        day: day.day,
        date: formatDate(day.date),
        aqi: day.aqi,
        level: day.category,
        pm2_5: Math.round(aqiData.predictions.pm2_5[index + 1]?.value || 0),
        pm10: Math.round(aqiData.predictions.pm10[index + 1]?.value || 0),
        description: getAQIDescription(day.category),
        trend: getTrendFromData(day.aqi, aqiData.overall_daily_aqi[index]?.aqi),
      })),
    };
  };

  const getWeatherCondition = (forecast) => {
    if (!forecast) return "partly cloudy";
    if (forecast.precipitation_mm > 10) return "rainy";
    if (forecast.max_temp > 30) return "sunny";
    return "partly cloudy";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const getAQIDescription = (category) => {
    const descriptions = {
      Good: "Excellent air quality conditions",
      Satisfactory: "Air quality is acceptable for most people",
      "Moderately Polluted":
        "Sensitive individuals should limit outdoor exposure",
      Poor: "Everyone should reduce outdoor activities",
      "Very Poor": "Avoid outdoor activities",
      Severe: "Health warning of emergency conditions",
    };
    return descriptions[category] || "Air quality information";
  };

  const getTrendFromData = (current, previous) => {
    if (!previous) return "stable";
    const diff = current - previous;
    if (diff > 10) return "increasing";
    if (diff < -10) return "decreasing";
    return "stable";
  };

  // Transform data for specific pollutants
  const transformDataForPollutant = (pollutantKey) => {
    const pollutantMap = {
      "PM2.5": "pm2_5",
      PM10: "pm10",
      "NO₂": "no2",
      "SO₂": "so2",
      CO: "co",
      "O₃": "o3",
    };

    const apiKey = pollutantMap[pollutantKey];
    if (!apiKey || !aqiData.predictions[apiKey]) return null;

    const predictions = aqiData.predictions[apiKey];
    const today = predictions[0];

    return {
      fullName: pollutantKey,
      about: getPollutantDescription(pollutantKey),
      healthEffects: getPollutantHealthEffects(pollutantKey),
      quickStats: {
        average: `${Math.round(today.value)} µg/m³`,
        status: today.category,
        cityCount: "50+",
      },
      cities: predictions.slice(1, 6).map((pred, index) => ({
        id: index + 1,
        city: `City ${index + 1}`,
        state: "India",
        value: Math.round(pred.value),
        level: pred.category,
        onPress: () => console.log(`City ${index + 1} pressed`),
      })),
    };
  };

  const getPollutantDescription = (pollutant) => {
    const descriptions = {
      "PM2.5":
        "Fine particulate matter with diameter less than 2.5 micrometers. These particles can penetrate deep into the lungs and bloodstream.",
      PM10: "Particulate matter with diameter less than 10 micrometers. Includes dust, pollen, and other airborne particles.",
      "NO₂":
        "Nitrogen dioxide is a gas that forms when fossil fuels are burned at high temperatures.",
      "SO₂":
        "Sulfur dioxide is a gas produced by volcanoes and industrial processes, especially burning fossil fuels.",
      CO: "Carbon monoxide is a colorless, odorless gas produced by incomplete combustion of carbon-containing fuels.",
      "O₃": "Ground-level ozone forms when pollutants react in sunlight. It is the main component of smog.",
    };
    return descriptions[pollutant] || "Air pollutant information";
  };

  const getPollutantHealthEffects = (pollutant) => {
    const effects = {
      "PM2.5": [
        "Respiratory and cardiovascular problems",
        "Aggravation of asthma and lung diseases",
        "Premature death in people with heart or lung disease",
      ],
      PM10: [
        "Irritation of eyes, nose, and throat",
        "Coughing and difficulty breathing",
        "Aggravation of asthma",
      ],
      "NO₂": [
        "Respiratory problems and reduced lung function",
        "Increased risk of respiratory infections",
        "Aggravation of asthma",
      ],
      "SO₂": [
        "Respiratory problems and breathing difficulties",
        "Eye irritation",
        "Aggravation of cardiovascular disease",
      ],
      CO: [
        "Reduced oxygen delivery to organs",
        "Headaches and dizziness",
        "At high levels can be fatal",
      ],
      "O₃": [
        "Chest pain and throat irritation",
        "Reduced lung function",
        "Worsening of asthma and emphysema",
      ],
    };
    return effects[pollutant] || ["Health effects vary by exposure level"];
  };

  // Handle AQI tab specifically
  if (pollutant === "AQI") {
    const transformedData = transformDataForAQI();
    console.log(transformedData);
    return (
      <ScrollView showsVerticalScrollIndicator={false}>
        <AQIDetailsCard data={transformedData} />
      </ScrollView>
    );
  }

  // Handle specific pollutant tabs
  const pollutantData = transformDataForPollutant(pollutant);

  if (!pollutantData) {
    return (
      <View
        style={{
          flex: 1,
          padding: 16,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 16, color: "#6b7280", textAlign: "center" }}>
          No data available for {pollutant}.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      <QuickStats stats={pollutantData.quickStats} />

      <View
        style={{
          backgroundColor: "white",
          borderRadius: 12,
          padding: 16,
          marginBottom: 20,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 12,
            color: "#1f2937",
          }}
        >
          About {pollutantData.fullName}
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: "#4b5563",
            lineHeight: 24,
          }}
        >
          {pollutantData.about}
        </Text>

        <Text
          style={{
            fontSize: 18,
            marginTop: 16,
            marginBottom: 8,
            color: "#374151",
            fontWeight: "600",
          }}
        >
          Health Effects:
        </Text>
        {pollutantData.healthEffects.map((effect, index) => (
          <Text
            key={index}
            style={{
              fontSize: 16,
              color: "#4b5563",
              marginLeft: 8,
              marginBottom: 4,
              lineHeight: 22,
            }}
          >
            • {effect}
          </Text>
        ))}
      </View>

      <View
        style={{
          backgroundColor: "white",
          borderRadius: 12,
          padding: 16,
          marginBottom: 20,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 12,
            color: "#1f2937",
          }}
        >
          {pollutantData.fullName} Levels in Major Cities
        </Text>
        {pollutantData.cities.map((cityData) => (
          <CityAQIListItem key={cityData.id} {...cityData} />
        ))}
      </View>
    </ScrollView>
  );
};

export default InfoScreen;
