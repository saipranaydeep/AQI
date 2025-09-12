import { Feather } from "@expo/vector-icons";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const HourlyForecastItem = ({ time, icon, temp, condition }) => (
  <View
    style={{
      alignItems: "center",
      backgroundColor: "white",
      borderRadius: 16,
      paddingHorizontal: 12,
      paddingVertical: 16,
      marginRight: 12,
      minWidth: 80,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
      borderWidth: 1,
      borderColor: "#F3F4F6",
    }}
  >
    <Text
      style={{
        fontSize: 12,
        fontWeight: "600",
        color: "#6B7280",
        marginBottom: 8,
      }}
    >
      {time}
    </Text>
    <View
      style={{
        width: 40,
        height: 40,
        backgroundColor: "#EBF8FF",
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 8,
      }}
    >
      {icon == "cloud-sun" ? (
        <FontAwesome5 name="cloud-sun" size={20} color="#3B82F6" />
      ) : (
        <Feather name={icon} size={20} color="#3B82F6" />
      )}
    </View>
    <Text
      style={{
        fontSize: 18,
        fontWeight: "bold",
        color: "#374151",
        marginBottom: 4,
      }}
    >
      {temp}°
    </Text>
    <Text
      style={{
        fontSize: 10,
        color: "#9CA3AF",
        textAlign: "center",
        lineHeight: 12,
      }}
      numberOfLines={2}
    >
      {condition}
    </Text>
  </View>
);

const StatCard = ({ value, unit, label, icon, color = "#3B82F6" }) => (
  <View
    style={{
      flex: 1,
      backgroundColor: "white",
      borderRadius: 16,
      padding: 16,
      marginHorizontal: 4,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
      borderWidth: 1,
      borderColor: "#F3F4F6",
    }}
  >
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 8,
      }}
    >
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          backgroundColor: color + "20",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Feather name={icon} size={16} color={color} />
      </View>
    </View>
    <Text style={{ fontSize: 20, fontWeight: "bold", color: "#374151" }}>
      {value}
      <Text style={{ fontSize: 12, color: "#9CA3AF", fontWeight: "normal" }}>
        {unit}
      </Text>
    </Text>
    <Text style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>
      {label}
    </Text>
  </View>
);

const WeatherPanel = ({ weather }) => {
  console.log("Here");
  console.log(weather);
  const [forecastType, setForecastType] = useState("Hourly");

  // Transform weather weather data from API
  const getWeatherIcon = (precipitation, temperature) => {
    if (precipitation > 10) return "cloud-rain";
    if (temperature > 30) return "sun";
    if (temperature < 20) return "cloud";
    return "cloud-sun";
  };

  const getCondition = (precipitation, temperature) => {
    if (precipitation > 10) return "Rainy";
    if (temperature > 30) return "Hot";
    if (temperature < 20) return "Cool";
    return "Partly Cloudy";
  };

  // Generate hourly weather (simulated from daily data)
  const generateHourlyForecast = () => {
    const hours = ["Now", "3PM", "6PM", "9PM", "12AM", "3AM", "6AM", "9AM"];
    const todayWeather = weather.weather[0];
    console.log(todayWeather);
    return hours.map((hour, index) => {
      // Simulate temperature variation throughout the day
      const tempVariation = Math.sin((index * Math.PI) / 4) * 3;
      const baseTemp = (todayWeather.max_temp + todayWeather.min_temp) / 2;
      const temp = Math.round(baseTemp + tempVariation);

      return {
        time: hour,
        icon: getWeatherIcon(todayWeather.precipitation_mm, temp),
        temp: temp,
        condition: getCondition(todayWeather.precipitation_mm, temp),
      };
    });
  };

  // Transform API weather to component format
  const transformForecastData = () => {
    console.log(weather.weather);
    return weather.weather.map((day) => ({
      time: day.day,
      icon: getWeatherIcon(day.precipitation_mm, day.max_temp),
      temp: Math.round(day.max_temp),
      condition: getCondition(day.precipitation_mm, day.max_temp),
      precipitation_mm: day.precipitation_mm,
      wind: day.wind,
    }));
  };

  const hourlyForecast = generateHourlyForecast();
  const dailyForecast = transformForecastData();

  // Get current weather stats
  const currentWeather = weather.weather[0];
  const avgHumidity = 65; // Default as not in API
  const windSpeed = Math.round(currentWeather.wind);
  const uvIndex = currentWeather.max_temp > 25 ? "High" : "Moderate";

  return (
    <View style={{ padding: 16 }}>
      {/* Header */}
      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}
      >
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#374151" }}>
            Weather Forecast
          </Text>
          <Text style={{ fontSize: 13, color: "#9CA3AF", marginTop: 2 }}>
            {weather.city} weather information
          </Text>
        </View>
        <View
          style={{
            width: 40,
            height: 40,
            backgroundColor: "#EBF8FF",
            borderRadius: 12,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Feather name="cloud" size={20} color="#3B82F6" />
        </View>
      </View>

      {/* Segmented Control - Mobile Optimized */}
      <View
        style={{
          backgroundColor: "white",
          borderRadius: 12,
          padding: 4,
          marginBottom: 16,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 2,
          elevation: 2,
          borderWidth: 1,
          borderColor: "#F3F4F6",
        }}
      >
        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity
            style={{
              flex: 1,
              paddingVertical: 10,
              borderRadius: 8,
              backgroundColor:
                forecastType === "Hourly" ? "#3B82F6" : "transparent",
            }}
            onPress={() => setForecastType("Hourly")}
            activeOpacity={0.7}
          >
            <Text
              style={{
                textAlign: "center",
                fontSize: 14,
                fontWeight: "600",
                color: forecastType === "Hourly" ? "white" : "#6B7280",
              }}
            >
              24-Hour
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flex: 1,
              paddingVertical: 10,
              borderRadius: 8,
              backgroundColor:
                forecastType === "Daily" ? "#3B82F6" : "transparent",
            }}
            onPress={() => setForecastType("Daily")}
            activeOpacity={0.7}
          >
            <Text
              style={{
                textAlign: "center",
                fontSize: 14,
                fontWeight: "600",
                color: forecastType === "Daily" ? "white" : "#6B7280",
              }}
            >
              4-Day
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Forecast Content */}
      <View
        style={{
          backgroundColor: "#F9FAFB",
          borderRadius: 16,
          padding: 16,
          marginBottom: 16,
        }}
      >
        {forecastType === "Hourly" ? (
          <>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Feather name="clock" size={16} color="#6B7280" />
              <Text
                style={{
                  marginLeft: 8,
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#374151",
                }}
              >
                Hourly Forecast
              </Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 16 }}
            >
              {hourlyForecast.map((item, index) => (
                <HourlyForecastItem key={`hourly-${index}`} {...item} />
              ))}
            </ScrollView>
          </>
        ) : (
          <>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Feather name="calendar" size={16} color="#6B7280" />
              <Text
                style={{
                  marginLeft: 8,
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#374151",
                }}
              >
                4-Day Forecast
              </Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 16 }}
            >
              {dailyForecast.map((item, index) => (
                <HourlyForecastItem key={`daily-${index}`} {...item} />
              ))}
            </ScrollView>
          </>
        )}
      </View>

      {/* Weather Stats Grid - Mobile Layout */}
      <View>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: "#374151",
            marginBottom: 12,
          }}
        >
          Weather Details
        </Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <StatCard
            value={avgHumidity}
            unit="%"
            label="Humidity"
            icon="droplet"
            color="#06B6D4"
          />
          <StatCard
            value={windSpeed}
            unit=" km/h"
            label="Wind Speed"
            icon="wind"
            color="#10B981"
          />
          <StatCard
            value={uvIndex}
            unit=""
            label="UV Index"
            icon="sun"
            color="#F59E0B"
          />
        </View>
      </View>

      {/* Additional Weather Info */}
      <View
        style={{
          backgroundColor: "white",
          borderRadius: 16,
          padding: 16,
          marginTop: 16,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 2,
          elevation: 2,
          borderWidth: 1,
          borderColor: "#F3F4F6",
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: "#374151",
            marginBottom: 12,
          }}
        >
          Today's Conditions
        </Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <Text style={{ fontSize: 14, color: "#6B7280" }}>
            High Temperature
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "600", color: "#374151" }}>
            {Math.round(currentWeather.max_temp)}°C
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <Text style={{ fontSize: 14, color: "#6B7280" }}>
            Low Temperature
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "600", color: "#374151" }}>
            {Math.round(currentWeather.min_temp)}°C
          </Text>
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ fontSize: 14, color: "#6B7280" }}>Precipitation</Text>
          <Text style={{ fontSize: 14, fontWeight: "600", color: "#374151" }}>
            {currentWeather.precipitation_mm} mm
          </Text>
        </View>
      </View>
    </View>
  );
};

export default WeatherPanel;
