import Feather from "@expo/vector-icons/Feather";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import AQIPanel from "./AQIPanel";
import ForecastPanel from "./ForecastPanel";
import WeatherPanel from "./WeatherPanel";

const AQIDetailsCard = ({ data }) => {
  const [activeTab, setActiveTab] = useState("AQI");

  const tabs = [
    { key: "AQI", label: "AQI", icon: "activity" },
    { key: "Weather", label: "Weather", icon: "sun" },
    { key: "Forecast", label: "6-Day AQI", icon: "bar-chart-2" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "AQI":
        return <AQIPanel data={data} />;
      case "Weather":
        return <WeatherPanel weather={data.weather} />;
      case "Forecast":
        return <ForecastPanel forecast={data.aqiForecast} />;
      default:
        return null;
    }
  };

  return (
    <View
      style={{
        borderRadius: 24,
        backgroundColor: "white",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 8,
        overflow: "hidden",
      }}
    >
      {/* Enhanced Tab Navigator with Gradient */}
      <LinearGradient
        colors={["#667eea", "#764ba2"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          paddingHorizontal: 6,
          paddingVertical: 8,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            backgroundColor: "rgba(255,255,255,0.15)",
            borderRadius: 20,
            padding: 4,
          }}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 12,
                paddingHorizontal: 8,
                borderRadius: 16,
                backgroundColor:
                  activeTab === tab.key ? "white" : "transparent",
                shadowColor: activeTab === tab.key ? "#000" : "transparent",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: activeTab === tab.key ? 0.1 : 0,
                shadowRadius: 4,
                elevation: activeTab === tab.key ? 2 : 0,
              }}
              onPress={() => setActiveTab(tab.key)}
            >
              <Feather
                name={tab.icon}
                size={16}
                color={
                  activeTab === tab.key ? "#667eea" : "rgba(255,255,255,0.8)"
                }
                style={{ marginRight: 6 }}
              />
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: "600",
                  color:
                    activeTab === tab.key ? "#667eea" : "rgba(255,255,255,0.9)",
                }}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      {/* Content Area */}
      <View style={{ backgroundColor: "#fafbff" }}>{renderContent()}</View>
    </View>
  );
};

export default AQIDetailsCard;
