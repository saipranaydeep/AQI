import { Text, View } from "react-native";

const StatItem = ({ value, label, valueColor = "#111827" }) => (
  <View className="flex-1 bg-gray-50 rounded-lg p-3 items-center mx-1 justify-center">
    <Text
      className="text-xl font-bold text-center"
      style={{ color: valueColor }}
    >
      {value}
    </Text>
    <Text className="text-sm text-gray-500 mt-1 text-center">{label}</Text>
  </View>
);

const QuickStats = ({ stats }) => {
  if (!stats) return null;
  return (
    <View className="bg-white rounded-xl p-4 mb-5 shadow-xl ">
      <Text className="text-xl font-bold mb-4 text-gray-900">Quick Stats</Text>
      <View className="flex-row justify-between">
        <StatItem
          value={stats.average}
          label="National Average"
          valueColor="#3B82F6"
        />
        <StatItem
          value={stats.status}
          label="Overall Status"
          valueColor="#EAB308"
        />
        <StatItem value={stats.cityCount} label="Cities Monitored" />
      </View>
    </View>
  );
};

export default QuickStats;
