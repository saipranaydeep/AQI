import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const POLLUTANTS = [
  { key: "AQI", label: "AQI", color: "#3B82F6" },
  { key: "PM2.5", label: "PM2.5", color: "#F59E0B" },
  { key: "PM10", label: "PM10", color: "#EF4444" },
  { key: "CO", label: "CO", color: "#10B981" },
  { key: "SO₂", label: "SO₂", color: "#8B5CF6" },
  { key: "NO₂", label: "NO₂", color: "#F97316" },
  { key: "O₃", label: "O₃", color: "#06B6D4" },
];

const PollutantsTab = ({ activeTab, onTabChange }) => {
  return (
    <View
      style={{
        backgroundColor: "white",
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#F3F4F6",
      }}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        style={{ flexGrow: 0 }}
      >
        {POLLUTANTS.map((pollutant, index) => {
          const isActive = activeTab === pollutant.key;

          return (
            <TouchableOpacity
              key={pollutant.key}
              style={{
                paddingVertical: 12,
                paddingHorizontal: 20,
                borderRadius: 25,
                marginRight: 12,
                minWidth: 80,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: isActive ? pollutant.color : "#F9FAFB",
                borderWidth: isActive ? 0 : 1,
                borderColor: "#E5E7EB",
                shadowColor: isActive ? pollutant.color : "transparent",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: isActive ? 0.2 : 0,
                shadowRadius: 4,
                elevation: isActive ? 3 : 0,
              }}
              onPress={() => onTabChange(pollutant.key)}
              activeOpacity={0.8}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                {isActive && (
                  <View
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: "white",
                      marginRight: 6,
                    }}
                  />
                )}
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: isActive ? "white" : "#6B7280",
                  }}
                >
                  {pollutant.label}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default PollutantsTab;
