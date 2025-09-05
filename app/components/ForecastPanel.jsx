import { Feather } from "@expo/vector-icons";
import { ScrollView, Text, View } from "react-native";
import ForecastListItem from "./ForecastListItem";

const ForecastPanel = ({ forecast }) => {
  const getAverageAQI = () => {
    const total = forecast.reduce((sum, item) => sum + item.aqi, 0);
    return Math.round(total / forecast.length);
  };

  const getWorstDay = () => {
    return forecast.reduce((worst, current) =>
      current.aqi > worst.aqi ? current : worst
    );
  };

  const averageAQI = getAverageAQI();
  const worstDay = getWorstDay();

  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      <View style={{ padding: 16 }}>
        {/* Header Section */}
        <View style={{ marginBottom: 20 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                backgroundColor: "#EBF8FF",
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <Feather name="calendar" size={20} color="#3B82F6" />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{ fontSize: 20, fontWeight: "bold", color: "#1F2937" }}
              >
                6-Day AQI Forecast
              </Text>
              <Text style={{ fontSize: 13, color: "#9CA3AF", marginTop: 2 }}>
                Air quality predictions for India
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Stats Cards */}
        <View style={{ flexDirection: "row", marginBottom: 20 }}>
          {/* Average AQI Card */}
          <View
            style={{
              flex: 1,
              backgroundColor: "white",
              borderRadius: 16,
              padding: 16,
              marginRight: 8,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 2,
              borderWidth: 1,
              borderColor: "#F3F4F6",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <Feather name="trending-up" size={16} color="#10B981" />
              <Text
                style={{
                  fontSize: 12,
                  color: "#9CA3AF",
                  marginLeft: 6,
                  fontWeight: "500",
                }}
              >
                6-Day Average
              </Text>
            </View>
            <Text
              style={{ fontSize: 24, fontWeight: "bold", color: "#1F2937" }}
            >
              {averageAQI}
            </Text>
            <Text style={{ fontSize: 11, color: "#9CA3AF" }}>AQI</Text>
          </View>

          {/* Worst Day Card */}
          <View
            style={{
              flex: 1,
              backgroundColor: "white",
              borderRadius: 16,
              padding: 16,
              marginLeft: 8,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 2,
              borderWidth: 1,
              borderColor: "#F3F4F6",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <Feather name="alert-triangle" size={16} color="#EF4444" />
              <Text
                style={{
                  fontSize: 12,
                  color: "#9CA3AF",
                  marginLeft: 6,
                  fontWeight: "500",
                }}
              >
                Highest AQI
              </Text>
            </View>
            <Text
              style={{ fontSize: 16, fontWeight: "bold", color: "#1F2937" }}
            >
              {worstDay.day}
            </Text>
            <Text style={{ fontSize: 11, color: "#EF4444", fontWeight: "600" }}>
              {worstDay.aqi} AQI
            </Text>
          </View>
        </View>

        {/* Air Quality Tip */}
        {/* <View
          style={{
            backgroundColor: "#FEF3C7",
            borderRadius: 16,
            padding: 16,
            marginBottom: 20,
            borderLeftWidth: 4,
            borderLeftColor: "#F59E0B",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
            <View
              style={{
                width: 32,
                height: 32,
                backgroundColor: "#FCD34D",
                borderRadius: 8,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <Feather name="info" size={16} color="#92400E" />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: "#92400E",
                  marginBottom: 4,
                }}
              >
                Health Recommendation
              </Text>
              <Text style={{ fontSize: 12, color: "#A16207", lineHeight: 16 }}>
                {averageAQI > 150
                  ? "Air quality is expected to be unhealthy. Consider staying indoors and using air purifiers."
                  : averageAQI > 100
                  ? "Moderate air quality expected. Sensitive individuals should limit outdoor activities."
                  : "Good air quality forecast. Safe for outdoor activities."}
              </Text>
            </View>
          </View>
        </View> */}

        {/* Filter/Sort Options */}
        {/* <View style={{ flexDirection: "row", marginBottom: 16 }}>
          <TouchableOpacity
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#F3F4F6",
              paddingVertical: 8,
              paddingHorizontal: 12,
              borderRadius: 12,
              marginRight: 8,
            }}
          >
            <Feather name="filter" size={14} color="#6B7280" />
            <Text
              style={{
                fontSize: 12,
                color: "#6B7280",
                marginLeft: 4,
                fontWeight: "500",
              }}
            >
              All Days
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#F3F4F6",
              paddingVertical: 8,
              paddingHorizontal: 12,
              borderRadius: 12,
            }}
          >
            <Feather name="arrow-down" size={14} color="#6B7280" />
            <Text
              style={{
                fontSize: 12,
                color: "#6B7280",
                marginLeft: 4,
                fontWeight: "500",
              }}
            >
              Sort by Date
            </Text>
          </TouchableOpacity>
        </View> */}

        {/* Forecast List */}
        <View style={{ marginBottom: 20 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#374151",
              marginBottom: 12,
            }}
          >
            Daily Forecasts
          </Text>
          {forecast.map((item, index) => (
            <ForecastListItem
              key={item.day}
              item={item}
              onPress={() => console.log(`Forecast for ${item.day} pressed`)}
            />
          ))}
        </View>

        {/* Footer Info */}
        <View
          style={{
            backgroundColor: "#F9FAFB",
            borderRadius: 12,
            padding: 16,
            borderWidth: 1,
            borderColor: "#E5E7EB",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Feather name="clock" size={14} color="#9CA3AF" />
            <Text
              style={{
                fontSize: 12,
                color: "#9CA3AF",
                marginLeft: 6,
                fontWeight: "500",
              }}
            >
              Last Updated
            </Text>
          </View>
          <Text style={{ fontSize: 11, color: "#6B7280" }}>
            Data updated every 3 hours • Next update at 3:00 PM
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default ForecastPanel;
