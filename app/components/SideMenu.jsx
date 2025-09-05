import Feather from "@expo/vector-icons/Feather";
import { useState } from "react";
import {
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width: screenWidth } = Dimensions.get("window");

const menuData = [
  {
    key: "ranking",
    icon: "bar-chart-2",
    title: "Rankings",
    subtitle: "Global air quality data",
    subItems: ["Global Rankings", "Country Comparison", "City Rankings"],
    color: "#3B82F6",
  },
  {
    key: "products",
    icon: "box",
    title: "Products",
    subtitle: "Tools and APIs",
    subItems: ["AQI Monitor", "AQI API", "Weather API", "Historical Data"],
    color: "#10B981",
  },
  {
    key: "resources",
    icon: "book-open",
    title: "Resources",
    subtitle: "Learn and get help",
    subItems: ["Documentation", "Blog", "Support", "Community"],
    color: "#F59E0B",
  },
  {
    key: "region",
    icon: "globe",
    title: "Region & Language",
    subtitle: "Localization settings",
    subItems: ["English (US)", "English (IN)", "中文", "Español"],
    color: "#8B5CF6",
  },
];

const Dropdown = ({ item, isExpanded, onPress }) => {
  return (
    <View style={{ marginBottom: 8 }}>
      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 16,
          borderRadius: 16,
          backgroundColor: isExpanded ? "#F9FAFB" : "transparent",
        }}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundColor: item.color + "20",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 12,
            }}
          >
            <Feather name={item.icon} size={20} color={item.color} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: "600", color: "#1F2937" }}>
              {item.title}
            </Text>
            <Text style={{ fontSize: 12, color: "#9CA3AF", marginTop: 2 }}>
              {item.subtitle}
            </Text>
          </View>
        </View>
        <View
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: isExpanded ? "white" : "#F3F4F6",
          }}
        >
          <Feather
            name={isExpanded ? "chevron-up" : "chevron-down"}
            size={16}
            color={isExpanded ? item.color : "#9CA3AF"}
          />
        </View>
      </TouchableOpacity>

      {isExpanded && (
        <View style={{ marginLeft: 56, marginRight: 16, marginTop: 8 }}>
          {item.subItems.map((subItem, index) => (
            <TouchableOpacity
              key={index}
              style={{
                paddingVertical: 12,
                paddingHorizontal: 16,
                borderRadius: 12,
                backgroundColor: "white",
                marginBottom: 4,
                borderWidth: 1,
                borderColor: "#F3F4F6",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 2,
                elevation: 1,
              }}
              onPress={() => console.log(`${item.title} - ${subItem} pressed`)}
              activeOpacity={0.7}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View
                  style={{
                    width: 4,
                    height: 16,
                    backgroundColor: "#E5E7EB",
                    borderRadius: 2,
                    marginRight: 12,
                  }}
                />
                <Text
                  style={{ fontSize: 14, color: "#374151", fontWeight: "500" }}
                >
                  {subItem}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const SideMenu = ({ onClose }) => {
  const [expandedMenu, setExpandedMenu] = useState(null);

  const handleMenuPress = (key) => {
    setExpandedMenu(expandedMenu === key ? null : key);
  };

  return (
    <View
      style={{
        width: screenWidth * 0.85, // 85% of screen width for mobile
        maxWidth: 320,
        height: "100%",
        backgroundColor: "white",
      }}
    >
      {/* Header - Mobile Optimized */}
      <View
        style={{
          backgroundColor: "#3B82F6",
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View>
            <Text style={{ fontSize: 24, fontWeight: "bold", color: "white" }}>
              AQI
            </Text>
            <Text style={{ fontSize: 13, color: "#DBEAFE", marginTop: 2 }}>
              Air Quality Monitor
            </Text>
          </View>
          <TouchableOpacity
            onPress={onClose}
            style={{
              width: 36,
              height: 36,
              backgroundColor: "rgba(255,255,255,0.2)",
              borderRadius: 10,
              alignItems: "center",
              justifyContent: "center",
            }}
            activeOpacity={0.7}
          >
            <Feather name="x" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Menu Content - Mobile Scroll */}
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16, paddingTop: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {menuData.map((item) => (
          <Dropdown
            key={item.key}
            item={item}
            isExpanded={expandedMenu === item.key}
            onPress={() => handleMenuPress(item.key)}
          />
        ))}

        {/* Divider */}
        <View
          style={{ height: 1, backgroundColor: "#F3F4F6", marginVertical: 20 }}
        />

        {/* Login Section - Mobile Optimized */}
        <TouchableOpacity
          onPress={() => console.log("Login Pressed")}
          style={{
            backgroundColor: "#3B82F6",
            borderRadius: 16,
            padding: 16,
            marginBottom: 20,
          }}
          activeOpacity={0.8}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View
              style={{
                width: 40,
                height: 40,
                backgroundColor: "rgba(255,255,255,0.2)",
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <Feather name="log-in" size={18} color="white" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: "600", color: "white" }}>
                Sign In
              </Text>
              <Text style={{ fontSize: 12, color: "#DBEAFE", marginTop: 1 }}>
                Access premium features
              </Text>
            </View>
            <Feather
              name="arrow-right"
              size={16}
              color="rgba(255,255,255,0.7)"
            />
          </View>
        </TouchableOpacity>

        {/* Help Section - Mobile Card */}
        <View
          style={{
            backgroundColor: "#F9FAFB",
            borderRadius: 16,
            padding: 16,
            marginBottom: 30,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Feather name="help-circle" size={18} color="#6B7280" />
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: "#374151",
                marginLeft: 8,
              }}
            >
              Need Help?
            </Text>
          </View>
          <Text
            style={{
              fontSize: 12,
              color: "#6B7280",
              lineHeight: 16,
              marginBottom: 12,
            }}
          >
            Get support, report issues, or learn more about air quality
            monitoring.
          </Text>
          <TouchableOpacity
            style={{ alignSelf: "flex-start" }}
            activeOpacity={0.7}
          >
            <Text style={{ fontSize: 13, color: "#3B82F6", fontWeight: "600" }}>
              Contact Support →
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SideMenu;
