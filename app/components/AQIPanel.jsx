import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Dimensions, Text, View } from "react-native";

const { width } = Dimensions.get("window");

const aqiScale = [
  {
    level: "Good",
    color: "#00A000", // Green
    bgColor: "#E6F4E6", // Light green
    range: "0-50",
    flex: 50,
  },
  {
    level: "Satisfactory",
    color: "#FFD700", // Yellow
    bgColor: "#FFF9E6", // Light yellow
    range: "51-100",
    flex: 50,
  },
  {
    level: "Moderately Polluted",
    color: "#FF8C00", // Orange
    bgColor: "#FFF0E0", // Light orange
    range: "101-200",
    flex: 50,
  },
  {
    level: "Poor",
    color: "#FF0000", // Red
    bgColor: "#FFE6E6", // Light red
    range: "201-300",
    flex: 50,
  },
  {
    level: "Very Poor",
    color: "#800080", // Purple
    bgColor: "#F0E6F0", // Light purple
    range: "301-400",
    flex: 50,
  },
  {
    level: "Severe",
    color: "#800000", // Maroon
    bgColor: "#F0E6E6", // Light maroon
    range: "401-500",
    flex: 50,
  },
];


const getAQIInfo = (level) => {
  const scale = aqiScale.find((item) => item.level === level);
  return scale || { color: "#6b7280", bgColor: "#f3f4f6" };
};

const MetricCard = ({ icon, value, label, color = "#667eea" }) => (
  <View
    style={{
      backgroundColor: "white",
      borderRadius: 20,
      padding: 16,
      marginBottom: 12,
      shadowColor: color,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
      borderWidth: 1,
      borderColor: `${color}15`,
    }}
  >
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <LinearGradient
        colors={[`${color}20`, `${color}10`]}
        style={{
          width: 48,
          height: 48,
          borderRadius: 16,
          alignItems: "center",
          justifyContent: "center",
          marginRight: 16,
        }}
      >
        {icon}
      </LinearGradient>
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 24,
            fontWeight: "700",
            color: "#1f2937",
            marginBottom: 2,
          }}
        >
          {value}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: "#6b7280",
            fontWeight: "500",
          }}
        >
          {label}
        </Text>
      </View>
    </View>
  </View>
);

const AQIPanel = ({ data }) => {
  const aqiInfo = getAQIInfo(data.level);

  return (
    <View style={{ padding: 20 }}>
      {/* Live Status Header with Pulse Animation */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 24,
          justifyContent: "center",
        }}
      >
        <BlurView
          intensity={20}
          tint="light"
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "rgba(239, 68, 68, 0.1)",
            paddingVertical: 8,
            paddingHorizontal: 16,
            borderRadius: 25,
            borderWidth: 1,
            borderColor: "rgba(239, 68, 68, 0.2)",
          }}
        >
          <View
            style={{
              width: 8,
              height: 8,
              backgroundColor: "#ef4444",
              borderRadius: 4,
              marginRight: 8,
            }}
          />
          <Text
            style={{
              color: "#dc2626",
              fontSize: 13,
              fontWeight: "700",
              letterSpacing: 0.5,
            }}
          >
            LIVE DATA
          </Text>
        </BlurView>
      </View>

      {/* Main AQI Display with Gradient */}
      <LinearGradient
        colors={[`${aqiInfo.color}08`, `${aqiInfo.color}03`]}
        style={{
          // width: "45%",
          borderRadius: 28,
          padding: 24,
          marginBottom: 20,
          borderWidth: 1,
          borderColor: `${aqiInfo.color}20`,
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: "#6b7280",
            marginBottom: 12,
            textAlign: "center",
          }}
        >
          AQI
        </Text>

        <View style={{ alignItems: "center", marginBottom: 20 }}>
          <Text
            style={{
              fontSize: 84,
              fontWeight: "900",
              color: aqiInfo.color,
              lineHeight: 90,
              textShadowColor: `${aqiInfo.color}20`,
              textShadowOffset: { width: 0, height: 2 },
              textShadowRadius: 4,
            }}
          >
            {data.value}
          </Text>

          <View
            style={{
              backgroundColor: aqiInfo.bgColor,
              paddingVertical: 12,
              paddingHorizontal: 24,
              borderRadius: 25,
              marginTop: 12,
              borderWidth: 1,
              borderColor: `${aqiInfo.color}30`,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                color: aqiInfo.color,
                letterSpacing: 0.5,
              }}
            >
              {data.level}
            </Text>
          </View>
        </View>
      </LinearGradient>
      {/* <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <LinearGradient
          colors={[`${aqiInfo.color}08`, `${aqiInfo.color}03`]}
          style={{
            width: "45%",
            borderRadius: 28,
            padding: 24,
            marginBottom: 20,
            borderWidth: 1,
            borderColor: `${aqiInfo.color}20`,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#6b7280",
              marginBottom: 12,
              textAlign: "center",
            }}
          >
            AQI (American St.)
          </Text>

          <View style={{ alignItems: "center", marginBottom: 20 }}>
            <Text
              style={{
                fontSize: 84,
                fontWeight: "900",
                color: aqiInfo.color,
                lineHeight: 90,
                textShadowColor: `${aqiInfo.color}20`,
                textShadowOffset: { width: 0, height: 2 },
                textShadowRadius: 4,
              }}
            >
              {data.value}
            </Text>

            <View
              style={{
                backgroundColor: aqiInfo.bgColor,
                paddingVertical: 12,
                paddingHorizontal: 24,
                borderRadius: 25,
                marginTop: 12,
                borderWidth: 1,
                borderColor: `${aqiInfo.color}30`,
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "700",
                  color: aqiInfo.color,
                  letterSpacing: 0.5,
                }}
              >
                {data.level}
              </Text>
            </View>
          </View>
        </LinearGradient>
      </View> */}
      {/* Weather Information */}
      <LinearGradient
        colors={["#667eea", "#764ba2"]}
        style={{
          borderRadius: 24,
          padding: 24,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: "white",
            marginBottom: 20,
          }}
        >
          Current Weather
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <View
            style={{
              width: 60,
              height: 60,
              backgroundColor: "rgba(255,255,255,0.2)",
              borderRadius: 20,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 20,
            }}
          >
            <Feather name="cloud-drizzle" size={32} color="white" />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 40,
                fontWeight: "800",
                color: "white",
                marginBottom: 4,
              }}
            >
              {data.weather[0].max_temp}°C
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: "rgba(255,255,255,0.8)",
                textTransform: "capitalize",
                fontWeight: "500",
              }}
            >
              {data.weather[0].condition}
            </Text>
          </View>
        </View>

        {/* Weather Stats in Row */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          {[
            {
              icon: (
                <MaterialCommunityIcons
                  name="water-percent"
                  size={20}
                  color="white"
                />
              ),
              value: `${data.weather[0].humidity}%`,
              label: "Humidity",
            },
            {
              icon: <Feather name="wind" size={20} color="white" />,
              value: `${data.weather[0].wind} km/h`,
              label: "Wind",
            },
            {
              icon: <Feather name="sun" size={20} color="white" />,
              value: data.weather[0].uv,
              label: "UV Index",
            },
          ].map((item, index) => (
            <View
              key={index}
              style={{
                alignItems: "center",
                backgroundColor: "rgba(255,255,255,0.15)",
                borderRadius: 16,
                paddingVertical: 12,
                paddingHorizontal: 16,
                flex: 1,
                marginHorizontal: 4,
              }}
            >
              {item.icon}
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "700",
                  color: "white",
                  marginTop: 8,
                }}
              >
                {item.value}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.7)",
                  marginTop: 2,
                  fontWeight: "500",
                }}
              >
                {item.label}
              </Text>
            </View>
          ))}
        </View>
      </LinearGradient>

      {/* Pollutants Card */}
      <View
        style={{
          backgroundColor: "white",
          borderRadius: 24,
          padding: 24,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.12,
          shadowRadius: 16,
          elevation: 8,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: "#1f2937",
            marginBottom: 20,
          }}
        >
          Pollutant Levels
        </Text>

        {/* PM Values with Enhanced Design */}
        <View
          style={{
            flexDirection: "row",
            marginBottom: 24,
          }}
        >
          <View
            style={{
              flex: 1,
              alignItems: "center",
              backgroundColor: "#fff7ed",
              borderRadius: 20,
              paddingVertical: 20,
              marginRight: 8,
              borderWidth: 1,
              borderColor: "#fed7aa",
            }}
          >
            <Text
              style={{
                fontSize: 32,
                fontWeight: "800",
                color: "#f97316",
                marginBottom: 8,
              }}
            >
              {data.pm10}
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: "#9ca3af",
                fontWeight: "600",
              }}
            >
              PM10 µg/m³
            </Text>
          </View>

          <View
            style={{
              flex: 1,
              alignItems: "center",
              backgroundColor: "#fef2f2",
              borderRadius: 20,
              paddingVertical: 20,
              marginLeft: 8,
              borderWidth: 1,
              borderColor: "#fecaca",
            }}
          >
            <Text
              style={{
                fontSize: 32,
                fontWeight: "800",
                color: "#ef4444",
                marginBottom: 8,
              }}
            >
              {data.pm2_5}
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: "#9ca3af",
                fontWeight: "600",
              }}
            >
              PM2.5 µg/m³
            </Text>
          </View>
        </View>

        {/* Enhanced AQI Scale */}
        <View>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#374151",
              marginBottom: 16,
            }}
          >
            AQI Reference Scale
          </Text>

          <View
            style={{
              flexDirection: "row",
              height: 12,
              borderRadius: 6,
              overflow: "hidden",
              marginBottom: 12,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            {aqiScale.map((item) => (
              <View
                key={item.level}
                style={{
                  flex: item.flex,
                  backgroundColor: item.color,
                }}
              />
            ))}
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 4,
            }}
          >
            <Text style={{ fontSize: 11, color: "#6b7280", fontWeight: "600" }}>
              Good
            </Text>
            <Text style={{ fontSize: 11, color: "#6b7280", fontWeight: "600" }}>
              Moderate
            </Text>
            <Text style={{ fontSize: 11, color: "#6b7280", fontWeight: "600" }}>
              Unhealthy
            </Text>
            <Text style={{ fontSize: 11, color: "#6b7280", fontWeight: "600" }}>
              Hazardous
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default AQIPanel;
