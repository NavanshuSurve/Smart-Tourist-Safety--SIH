import React, { useState } from "react";
import { Link } from "expo-router";
import Weather from "./weather";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Pressable,
} from "react-native";
import {
  Ionicons,
  MaterialIcons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

export default function Home() {
  const [sosPressed, setSosPressed] = useState(false);

  const handleSosPress = () => {
    setSosPressed(true);
    // Add SOS functionality here
    console.log("SOS Button Pressed!");
    setTimeout(() => setSosPressed(false), 3000);
  };

  const emergencyTypes = [
    {
      id: 1,
      name: "Medical",
      icon: "medical-bag",
      library: "MaterialCommunityIcons",
      color: "#90EE90",
    },
    {
      id: 2,
      name: "Fire",
      icon: "fire",
      library: "Ionicons",
      color: "#FF6B6B",
    },
    {
      id: 3,
      name: "Natural disaster",
      icon: "earthquake",
      library: "MaterialIcons",
      color: "#87CEEB",
    },
    {
      id: 4,
      name: "Accident",
      icon: "car-crash",
      library: "MaterialIcons",
      color: "#DDA0DD",
    },
    {
      id: 5,
      name: "Violence",
      icon: "security",
      library: "MaterialIcons",
      color: "#FFB6C1",
    },
    {
      id: 6,
      name: "Rescue",
      icon: "helicopter",
      library: "MaterialCommunityIcons",
      color: "#F0E68C",
    },
  ];

  const renderIcon = (iconName, library, size = 24, color = "#333") => {
    switch (library) {
      case "Ionicons":
        return <Ionicons name={iconName} size={size} color={color} />;
      case "MaterialIcons":
        return <MaterialIcons name={iconName} size={size} color={color} />;
      case "MaterialCommunityIcons":
        return (
          <MaterialCommunityIcons name={iconName} size={size} color={color} />
        );
      default:
        return <Ionicons name="help" size={size} color={color} />;
    }
  };

  const renderEmergencyButton = (item) => (
    <TouchableOpacity
      key={item.id}
      style={[styles.emergencyButton, { backgroundColor: item.color }]}
    >
      {renderIcon(item.icon, item.library, 28, "#333")}
      <Text style={styles.emergencyButtonText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Home Screen</Text>

        {/* Button to navigate to Maps screen */}
        <Link href="/maps">
          <Text style={{ fontSize: 18, color: "blue" }}>Go to Maps</Text>
        </Link>
      </View>
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Ionicons name="flash" size={28} color="#FF6B35" />
            <View style={styles.locationContainer}>
              <Text style={styles.locationLabel}>Current location</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location" size={16} color="#333" />
                <Text style={styles.locationText}>
                  4th Mound road, California
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="camera-outline" size={24} color="#333" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="notifications-outline" size={24} color="#333" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Greeting */}
          <Text style={styles.greeting}>Hello, User</Text>

          {/* Weather Card */}
          <Weather />

          {/* Scam Safe Button */}
          <TouchableOpacity style={styles.scamSafeButton}>
            <Text style={styles.scamSafeText}>Scam Safe</Text>
          </TouchableOpacity>

          {/* SOS Button */}
          <View style={styles.sosContainer}>
            <Pressable
              style={[styles.sosButton, sosPressed && styles.sosButtonPressed]}
              onPress={handleSosPress}
              onPressIn={() => setSosPressed(true)}
              onPressOut={() => setSosPressed(false)}
            >
              <Text style={styles.sosText}>SOS</Text>
              <Text style={styles.sosSubtext}>Press 3 second</Text>
            </Pressable>
          </View>

          {/* Emergency Types */}
          <Text style={styles.sectionTitle}>What's your lookout?</Text>

          <View style={styles.emergencyGrid}>
            {emergencyTypes.map(renderEmergencyButton)}
          </View>
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="home" size={24} color="#FF6B35" />
            <Text style={[styles.navText, styles.navTextActive]}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="people-outline" size={24} color="#666" />
            <Text style={styles.navText}>My circle</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="compass-outline" size={24} color="#666" />
            <Text style={styles.navText}>Explore</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="person-outline" size={24} color="#666" />
            <Text style={styles.navText}>Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: "#f5f5f5",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  locationContainer: {
    marginLeft: 12,
  },
  locationLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 2,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginLeft: 4,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIcon: {
    marginLeft: 16,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
  weatherCard: {
    backgroundColor: "#4A5568",
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  weatherTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    letterSpacing: 1,
  },
  weatherInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  weatherTemp: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
  },
  scamSafeButton: {
    backgroundColor: "#F6AD55",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 30,
  },
  scamSafeText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  sosContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  sosButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#FF6B6B",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FF6B6B",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  sosButtonPressed: {
    transform: [{ scale: 0.95 }],
    shadowOpacity: 0.5,
  },
  sosText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    letterSpacing: 2,
  },
  sosSubtext: {
    fontSize: 14,
    color: "#fff",
    marginTop: 4,
    opacity: 0.9,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
    marginBottom: 20,
  },
  emergencyGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  emergencyButton: {
    width: "48%",
    aspectRatio: 2,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    flexDirection: "row",
  },
  emergencyButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginLeft: 8,
  },
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    flexDirection: "row",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    paddingBottom: 30,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
  },
  navText: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  navTextActive: {
    color: "#FF6B35",
    fontWeight: "600",
  },
});
