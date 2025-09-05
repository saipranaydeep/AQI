import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  Alert,
  Animated,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ErrorBoundary from "./components/ErrorBoundary";
import InfoScreen from "./components/InfoScreen";
import Navbar from "./components/Navbar";
import PollutantsTab from "./components/PollutantsTab";
import "./globals.css";

// Create QueryClient instance
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
    },
    mutations: {
      retry: 1,
    },
  },
});

// Error Boundary Component
const ErrorBoundaryComponent = ({ children }) => {
  return (
    <ErrorBoundary
      fallback={({ error, resetErrorBoundary }) => (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
            backgroundColor: "#f9fafb",
          }}
        >
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 12,
              padding: 24,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
              width: "100%",
              maxWidth: 400,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                color: "#ef4444",
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              Something went wrong
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#6b7280",
                marginBottom: 16,
                textAlign: "center",
                lineHeight: 20,
              }}
            >
              {error.message ||
                "An unexpected error occurred. Please try again."}
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: "#3b82f6",
                borderRadius: 8,
                paddingVertical: 12,
                paddingHorizontal: 24,
                alignItems: "center",
              }}
              onPress={resetErrorBoundary}
            >
              <Text
                style={{
                  color: "white",
                  fontSize: 16,
                  fontWeight: "600",
                }}
              >
                Try Again
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    >
      {children}
    </ErrorBoundary>
  );
};

function AppContent() {
  const [activePollutant, setActivePollutant] = useState("AQI");
  const [selectedCity, setSelectedCity] = useState("Delhi");
  const fadeAnim = useState(new Animated.Value(1))[0];

  // Handle tab change with smooth animation
  const handleTabChange = (newPollutant) => {
    // Only animate if actually changing tabs
    if (newPollutant === activePollutant) return;

    // Smooth transition animation
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.7,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    setActivePollutant(newPollutant);
  };

  // Handle city change
  const handleCityChange = (newCity) => {
    if (newCity && newCity !== selectedCity) {
      setSelectedCity(newCity);

      // Optional: Show confirmation
      // Alert.alert(
      //   "City Changed",
      //   `Now showing data for ${newCity}`,
      //   [{ text: "OK" }]
      // );
    }
  };

  // Handle network errors globally
  useEffect(() => {
    const handleNetworkError = () => {
      Alert.alert(
        "Network Error",
        "Please check your internet connection and try again.",
        [{ text: "OK" }]
      );
    };

    // You can add network state listeners here if needed
    // NetInfo.addEventListener(handleNetworkError);

    return () => {
      // Cleanup listeners
    };
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {/* Background Gradient */}
      <LinearGradient
        colors={["#f8fafc", "#e2e8f0", "#f1f5f9"]}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
        }}
      />

      <SafeAreaView style={{ flex: 1 }}>
        <ExpoStatusBar style="dark" />

        {/* Fixed Header Section */}
        <View
          style={{
            backgroundColor: "transparent",
            zIndex: 10,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 8,
          }}
        >
          <Navbar onCityChange={handleCityChange} selectedCity={selectedCity} />
          <PollutantsTab
            activeTab={activePollutant}
            onTabChange={handleTabChange}
          />
        </View>

        {/* Main Content Area with Animation */}
        <Animated.View
          style={{
            flex: 1,
            opacity: fadeAnim,
          }}
        >
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{
              flexGrow: 1,
              paddingTop: 8,
              paddingHorizontal: 16,
              paddingBottom: 32,
            }}
            showsVerticalScrollIndicator={false}
            bounces={true}
            alwaysBounceVertical={false}
            decelerationRate="fast"
          >
            <View style={{ flex: 1 }}>
              <ErrorBoundaryComponent>
                <InfoScreen
                  pollutant={activePollutant}
                  selectedCity={selectedCity}
                />
              </ErrorBoundaryComponent>
            </View>
          </ScrollView>
        </Animated.View>

        {/* Optional: Floating refresh button */}
        {/* <View
          style={{
            position: "absolute",
            bottom: 30,
            right: 20,
            zIndex: 20,
          }}
        >
          <TouchableOpacity
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: '#3b82f6',
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: '#3b82f6',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 8,
            }}
            onPress={() => {
              // Trigger refresh
            }}
          >
            <Feather name="refresh-cw" size={24} color="white" />
          </TouchableOpacity>
        </View> */}
      </SafeAreaView>
    </View>
  );
}

export default function Index() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
