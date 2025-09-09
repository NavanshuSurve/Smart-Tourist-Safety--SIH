import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import * as Location from "expo-location";

export default function Weather() {
  const [weather, setWeather] = useState(null);
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Permission to access location denied");
        setLoading(false);
        return;
      }

      try {
        let loc = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = loc.coords;
        setCoords({ latitude, longitude });

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

        let res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        let data = await res.json();
        console.log("Weather API response:", data);
        setWeather(data.current_weather);
      } catch (err) {
        console.error("Weather API failed:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <View style={styles.card}>
        <ActivityIndicator size="small" color="#fff" />
        <Text style={styles.loading}>Loading weather...</Text>
      </View>
    );
  }

  if (!weather) {
    return (
      <View style={styles.card}>
        <Text style={styles.error}>Could not fetch weather data</Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Text style={styles.temp}>{Math.round(weather.temperature)}° C</Text>
      <Text style={styles.desc}>Windspeed: {weather.windspeed} km/h</Text>
      {coords && (
        <Text style={styles.desc}>
          Location: {coords.latitude.toFixed(4)}, {coords.longitude.toFixed(4)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#4a90e2",
    borderRadius: 10,
    padding: 15,
    margin: 15,
    alignItems: "center",
  },
  temp: { fontSize: 26, fontWeight: "600", color: "#fff", marginVertical: 5 },
  desc: { fontSize: 16, color: "#eee", fontStyle: "italic" },
  loading: { marginTop: 5, color: "#fff" },
  error: { color: "red" },
});
