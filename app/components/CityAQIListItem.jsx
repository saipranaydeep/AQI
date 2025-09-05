import { Feather } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { getQualityInfo } from "../../data/data";

const CityAQIListItem = ({ city, state, value, level, onPress }) => {
  const qualityInfo = getQualityInfo(level);

  return (
    <TouchableOpacity
      style={{
        backgroundColor: "white",
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
        borderLeftWidth: 4,
        borderLeftColor: qualityInfo.color || "#E5E7EB",
      }}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Left Side - City Info */}
        <View style={{ flex: 1, marginRight: 16 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 4,
            }}
          >
            <View
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: qualityInfo.color || "#9CA3AF",
                marginRight: 8,
              }}
            />
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                color: "#1F2937",
                flex: 1,
              }}
              numberOfLines={1}
            >
              {city}
            </Text>
          </View>
          <Text
            style={{
              fontSize: 14,
              color: "#6B7280",
              marginLeft: 14,
              marginBottom: 8,
            }}
          >
            {state}
          </Text>

          {/* Status Row */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginLeft: 14,
            }}
          >
            <Feather name="clock" size={12} color="#9CA3AF" />
            <Text style={{ fontSize: 11, color: "#9CA3AF", marginLeft: 4 }}>
              Updated 5 min ago
            </Text>
          </View>
        </View>

        {/* Right Side - AQI Info */}
        <View style={{ alignItems: "flex-end" }}>
          {/* AQI Value */}
          <View style={{ alignItems: "center", marginBottom: 8 }}>
            <Text
              style={{
                fontSize: 24,
                fontWeight: "900",
                color: "#1F2937",
                lineHeight: 28,
              }}
            >
              {value}
            </Text>
            <Text style={{ fontSize: 11, color: "#6B7280", fontWeight: "500" }}>
              µg/m³
            </Text>
          </View>

          {/* Quality Badge */}
          <View
            style={{
              backgroundColor: qualityInfo.backgroundColor,
              paddingVertical: 6,
              paddingHorizontal: 12,
              borderRadius: 12,
              minWidth: 70,
              alignItems: "center",
              marginBottom: 6,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: "bold",
                color: qualityInfo.color,
              }}
            >
              {level}
            </Text>
          </View>

          {/* Trend Indicator */}
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Feather name="trending-up" size={12} color="#10B981" />
            <Text
              style={{
                fontSize: 11,
                color: "#10B981",
                marginLeft: 2,
                fontWeight: "500",
              }}
            >
              +2.1%
            </Text>
          </View>
        </View>
      </View>

      {/* Subtle Bottom Indicator */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 16,
          right: 16,
          height: 2,
          backgroundColor: qualityInfo.color + "30",
          borderRadius: 1,
        }}
      />
    </TouchableOpacity>
  );
};

export default CityAQIListItem;
