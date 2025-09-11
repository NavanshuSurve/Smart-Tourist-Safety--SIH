// SOSButton.jsx
import React, { useState, useRef } from "react";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native";
import * as Location from "expo-location";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SOSButton() {
  const [isPressed, setIsPressed] = useState(false);
  const pressTimer = useRef(null);

  const triggerSOS = async () => {
    try {
      // Ask for location permissions
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission denied", "Location access is required.");
        return;
      }

      // Get current location
      const location = await Location.getCurrentPositionAsync({});
      const coords = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        timestamp: new Date().toISOString(),
      };

      // Store location locally
      await AsyncStorage.setItem("lastSOSLocation", JSON.stringify(coords));

      // Show alert with location
      Alert.alert(
        "🚨 SOS Triggered!",
        `Location:\nLatitude: ${coords.latitude}\nLongitude: ${coords.longitude}`
      );

      console.log("SOS Location saved:", coords);
    } catch (error) {
      console.error("Error getting location:", error);
      Alert.alert("Error", "Failed to get location.");
    }
  };

  const handlePressIn = () => {
    setIsPressed(true);
    pressTimer.current = setTimeout(() => {
      triggerSOS();
      setIsPressed(false);
    }, ); // 3 sec hold
  };

  const handlePressOut = () => {
    setIsPressed(false);
    clearTimeout(pressTimer.current);
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.sosButton, isPressed && styles.sosButtonPressed]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Text style={styles.sosText}>SOS</Text>
        
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 40,
  },
  sosButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#FF3B30",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FF3B30",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  sosButtonPressed: {
    transform: [{ scale: 0.95 }],
    shadowOpacity: 0.6,
  },
  sosText: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
    letterSpacing: 2,
  },
  subText: {
    fontSize: 14,
    color: "#fff",
    marginTop: 6,
    opacity: 0.9,
  },
});
