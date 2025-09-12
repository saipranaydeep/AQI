import Feather from "@expo/vector-icons/Feather";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Modal from "react-native-modal";
import { isValidCityName } from "../api";
import SideMenu from "./SideMenu";

const Navbar = ({ onCityChange, selectedCity = "Delhi" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Popular Indian cities for suggestions
  const popularCities = [
    "Delhi",
    "Mumbai",
    "Bangalore",
    "Chennai",
    "Kolkata",
    "Hyderabad",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
    "Kanpur",
    "Nagpur",
    "Indore",
    "Bhopal",
    "Visakhapatnam",
  ];

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleSearchFocus = () => {
    setIsSearchFocused(true);
    if (searchQuery.length === 0) {
      setShowSuggestions(true);
    }
  };

  const handleSearchBlur = () => {
    setIsSearchFocused(false);
    // Delay hiding suggestions to allow for selection
    setTimeout(() => {
      setShowSuggestions(false);
    }, 200);
  };

  const handleSearchChange = (text) => {
    setSearchQuery(text);
    setShowSuggestions(text.length > 0 || isSearchFocused);
  };

  const handleCitySelect = (city) => {
    setSearchQuery(city);
    setShowSuggestions(false); // ✅ Close dropdown after selection
    if (onCityChange && isValidCityName(city)) {
      onCityChange(city);
    }
  };

  const handleSearchSubmit = () => {
    const trimmedQuery = searchQuery.trim();
    if (isValidCityName(trimmedQuery)) {
      handleCitySelect(trimmedQuery);
    } else if (trimmedQuery.length > 0) {
      alert("Please enter a valid city name");
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setShowSuggestions(false);
  };

  // Filter cities based on search query
  const filteredCities = popularCities.filter((city) =>
    city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const displayCities =
    searchQuery.length > 0 ? filteredCities : popularCities.slice(0, 8);

  return (
    <View style={{ position: "relative" }}>
      <LinearGradient
        colors={["#667eea", "#764ba2"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingVertical: 16,
          paddingHorizontal: 20,
          shadowColor: "#667eea",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 8,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {/* Enhanced Logo */}
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <LinearGradient
              colors={["#ffffff", "#f0f9ff"]}
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2,
              }}
            >
              <Text
                style={{
                  color: "#667eea",
                  fontSize: 16,
                  fontWeight: "900",
                  textShadowColor: "#667eea20",
                  textShadowOffset: { width: 1, height: 1 },
                  textShadowRadius: 2,
                }}
              >
                AQI
              </Text>
            </LinearGradient>
          </View>

          {/* Enhanced Search Bar */}
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: isSearchFocused
                ? "rgba(255,255,255,0.25)"
                : "rgba(255,255,255,0.15)",
              borderRadius: 25,
              paddingHorizontal: 16,
              paddingVertical: 12,
              marginHorizontal: 16,
              borderWidth: 2,
              borderColor: isSearchFocused
                ? "rgba(255,255,255,0.4)"
                : "rgba(255,255,255,0.2)",
            }}
          >
            <Feather
              name="search"
              size={20}
              color={isSearchFocused ? "white" : "rgba(255,255,255,0.7)"}
            />
            <TextInput
              value={searchQuery}
              onChangeText={handleSearchChange}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              onSubmitEditing={handleSearchSubmit}
              placeholder={`Search cities... (Current: ${selectedCity})`}
              placeholderTextColor="rgba(255,255,255,0.6)"
              style={{
                flex: 1,
                marginLeft: 12,
                fontSize: 16,
                color: "white",
                fontWeight: "500",
              }}
              returnKeyType="search"
              autoCorrect={false}
              autoCapitalize="words"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={clearSearch} // ✅ fixed
                style={{
                  padding: 4,
                  backgroundColor: "rgba(255,255,255,0.2)",
                  borderRadius: 12,
                }}
              >
                <Feather name="x" size={16} color="white" />
              </TouchableOpacity>
            )}
          </View>

          {/* Enhanced Menu Button */}
          <TouchableOpacity
            onPress={toggleMenu}
            style={{
              width: 44,
              height: 44,
              backgroundColor: "rgba(255,255,255,0.2)",
              borderRadius: 14,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.3)",
            }}
            activeOpacity={0.8}
          >
            <Feather name="menu" size={22} color="white" />
          </TouchableOpacity>
        </View>

        {/* Current City Display */}
        {!showSuggestions && (
          <BlurView
            intensity={20}
            tint="light"
            style={{
              marginTop: 12,
              backgroundColor: "rgba(255,255,255,0.1)",
              borderRadius: 16,
              padding: 12,
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.2)",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Feather name="map-pin" size={14} color="rgba(255,255,255,0.8)" />
              <Text
                style={{
                  color: "rgba(255,255,255,0.9)",
                  fontSize: 13,
                  fontWeight: "600",
                  marginLeft: 6,
                  textAlign: "center",
                }}
              >
                Showing data for {selectedCity}
              </Text>
            </View>
          </BlurView>
        )}
      </LinearGradient>

      {/* City Suggestions Dropdown */}
      {showSuggestions && (
        <View
          style={{
            position: "absolute",
            top: "100%",
            left: 20,
            right: 20,
            zIndex: 1000,
            backgroundColor: "white",
            borderRadius: 16,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 12,
            elevation: 8,
            maxHeight: 300,
          }}
        >
          <View style={{ padding: 12 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: "#6b7280",
                marginBottom: 8,
                paddingHorizontal: 4,
              }}
            >
              {searchQuery.length > 0 ? "Search Results" : "Popular Cities"}
            </Text>

            <FlatList
              data={displayCities}
              keyExtractor={(item) => item}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    paddingVertical: 12,
                    paddingHorizontal: 12,
                    borderRadius: 8,
                    backgroundColor:
                      item === selectedCity ? "#f3f4f6" : "transparent",
                  }}
                  onPress={() => handleCitySelect(item)}
                  activeOpacity={0.7}
                >
                  <View
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      backgroundColor:
                        item === selectedCity ? "#3b82f6" : "#f3f4f6",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 12,
                    }}
                  >
                    <Feather
                      name="map-pin"
                      size={14}
                      color={item === selectedCity ? "white" : "#6b7280"}
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: item === selectedCity ? "600" : "500",
                      color: item === selectedCity ? "#1f2937" : "#374151",
                      flex: 1,
                    }}
                  >
                    {item}
                  </Text>
                  {item === selectedCity && (
                    <Feather name="check" size={16} color="#3b82f6" />
                  )}
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => (
                <View
                  style={{
                    height: 1,
                    backgroundColor: "#f3f4f6",
                    marginHorizontal: 12,
                  }}
                />
              )}
            />

            {displayCities.length === 0 && searchQuery.length > 0 && (
              <View
                style={{
                  paddingVertical: 20,
                  alignItems: "center",
                }}
              >
                <Feather name="search" size={24} color="#d1d5db" />
                <Text
                  style={{
                    fontSize: 14,
                    color: "#9ca3af",
                    marginTop: 8,
                    textAlign: "center",
                  }}
                >
                  No cities found matching "{searchQuery}"
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: "#d1d5db",
                    marginTop: 4,
                    textAlign: "center",
                  }}
                >
                  Try a different search term
                </Text>
              </View>
            )}
          </View>
        </View>
      )}

      <Modal
        isVisible={isMenuOpen}
        onBackdropPress={toggleMenu}
        animationIn="slideInRight"
        animationOut="slideOutRight"
        style={{
          margin: 0,
          justifyContent: "flex-start",
          alignItems: "flex-end",
        }}
        backdropOpacity={0.5}
        useNativeDriverForBackdrop
        hideModalContentWhileAnimating
      >
        <SideMenu onClose={toggleMenu} />
      </Modal>
    </View>
  );
};

export default Navbar;
