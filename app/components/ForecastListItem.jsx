import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { getQualityInfo, getTrendInfo } from "../../data/data";

const ForecastListItem = ({ item, onPress }) => {
  const qualityInfo = getQualityInfo(item.level);
  const trendInfo = getTrendInfo(item.trend);

  return (
    <TouchableOpacity
      style={{
        backgroundColor: "white",
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderWidth: 1,
        borderColor: "#F3F4F6",
        borderLeftWidth: 4,
        borderLeftColor: qualityInfo.color,
      }}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header Row - Day and Level Badge */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 12,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold", color: "#1F2937" }}>
            {item.day}
          </Text>
          <Text style={{ fontSize: 13, color: "#9CA3AF", marginTop: 2 }}>
            {item.date}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: qualityInfo.backgroundColor,
            paddingVertical: 6,
            paddingHorizontal: 12,
            borderRadius: 12,
            shadowColor: qualityInfo.color,
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.2,
            shadowRadius: 2,
            elevation: 2,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              fontWeight: "bold",
              color: qualityInfo.color,
            }}
          >
            {item.level}
          </Text>
        </View>
      </View>

      {/* Main Content Row */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Left Side - Pollutant Values */}
        <View style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <View
              style={{
                width: 32,
                height: 32,
                backgroundColor: qualityInfo.color + "20",
                borderRadius: 8,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <Feather name="activity" size={16} color={qualityInfo.color} />
            </View>
            <View>
              <Text
                style={{ fontSize: 20, fontWeight: "bold", color: "#1F2937" }}
              >
                {item.aqi}
              </Text>
              <Text style={{ fontSize: 11, color: "#9CA3AF" }}>AQI</Text>
            </View>
          </View>

          {/* PM Values Row */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 8,
            }}
          >
            <View style={{ alignItems: "center" }}>
              <Text
                style={{ fontSize: 14, fontWeight: "bold", color: "#374151" }}
              >
                {item.pm2_5}
              </Text>
              <Text style={{ fontSize: 10, color: "#9CA3AF" }}>PM2.5</Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text
                style={{ fontSize: 14, fontWeight: "bold", color: "#374151" }}
              >
                {item.pm10}
              </Text>
              <Text style={{ fontSize: 10, color: "#9CA3AF" }}>PM10</Text>
            </View>
          </View>
        </View>

        {/* Right Side - Description and Trend */}
        <View style={{ alignItems: "flex-end", flex: 1, marginLeft: 16 }}>
          <Text
            style={{
              fontSize: 13,
              color: "#6B7280",
              textAlign: "right",
              marginBottom: 8,
              lineHeight: 16,
            }}
          >
            {item.description}
          </Text>

          {/* Trend Indicator */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: trendInfo.color + "20",
              paddingVertical: 4,
              paddingHorizontal: 8,
              borderRadius: 12,
            }}
          >
            <MaterialCommunityIcons
              name={trendInfo.icon}
              size={14}
              color={trendInfo.color}
            />
            <Text
              style={{
                fontSize: 11,
                fontWeight: "600",
                marginLeft: 4,
                color: trendInfo.color,
              }}
            >
              {item.trend}
            </Text>
          </View>
        </View>
      </View>

      {/* Progress Indicator */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 16,
          right: 16,
          height: 3,
          backgroundColor: "#F3F4F6",
          borderRadius: 2,
        }}
      >
        <View
          style={{
            height: "100%",
            width: `${Math.min((item.aqi / 300) * 100, 100)}%`,
            backgroundColor: qualityInfo.color,
            borderRadius: 2,
          }}
        />
      </View>
    </TouchableOpacity>
  );
};

export default ForecastListItem;
