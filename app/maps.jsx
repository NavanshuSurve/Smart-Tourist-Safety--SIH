import React, { useState, useRef } from "react";
import { View, StyleSheet, Text, TextInput, Button, Alert, Modal, TouchableOpacity } from "react-native";
import MapView, { Polygon, Marker, Callout } from "react-native-maps";
import dataset from "../assets/DehradunStats.json";

export default function Maps() {
  const [region, setRegion] = useState({
    latitude: 30.3165,
    longitude: 78.0322,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFeature, setSelectedFeature] = useState(null); // 📌 State for selected polygon
  const mapRef = useRef(null);

  const getFillColor = (props) => {
    if (props.safety === "unsafe") return "rgba(255,0,0,0.3)";
    if (props.cost === "high") return "rgba(255,165,0,0.3)";
    if (props.cost === "low") return "rgba(0,255,0,0.3)";
    return "rgba(0,0,255,0.3)";
  };

  const getCentroid = (coords) => {
    let lat = 0,
      lon = 0;
    coords.forEach(([lng, latVal]) => {
      lat += latVal;
      lon += lng;
    });
    return {
      latitude: lat / coords.length,
      longitude: lon / coords.length,
    };
  };

  // 📍 Search and move map
  const handleSearch = () => {
    const foundFeature = dataset.features.find((feature) =>
      feature.properties.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (foundFeature) {
      const coords = foundFeature.geometry.coordinates[0];
      const centroid = getCentroid(coords);

      // Move map to the location
      mapRef.current.animateToRegion({
        latitude: centroid.latitude,
        longitude: centroid.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });
    } else {
      Alert.alert("Not found", "No matching location found in dataset.");
    }
  };

  return (
    <View style={styles.container}>
      {/* 🔍 Search Bar + Button */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchBar}
          placeholder="Search area..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Button title="Go" onPress={handleSearch} />
      </View>

      <MapView ref={mapRef} style={styles.map} initialRegion={region}>
        {dataset.features.map((feature, index) => {
          const coords = feature.geometry.coordinates[0];
          const centroid = getCentroid(coords);

          return (
            <React.Fragment key={index}>
              {/* Polygon with onPress */}
              <Polygon
                coordinates={coords.map(([lon, lat]) => ({
                  latitude: lat,
                  longitude: lon,
                }))}
                strokeColor="rgba(0,0,0,0.6)"
                fillColor={getFillColor(feature.properties)}
                strokeWidth={2}
                tappable
                onPress={() => setSelectedFeature(feature.properties)} // 📌 Save selected feature
              />

              {/* Marker with callout (optional, keep if needed) */}
              <Marker coordinate={centroid}>
                <Callout>
                  <View>
                    <Text style={{ fontWeight: "bold" }}>
                      {feature.properties.name}
                    </Text>
                    <Text>Cost: {feature.properties.cost}</Text>
                    <Text>Popularity: {feature.properties.popularity}</Text>
                    <Text>Safety: {feature.properties.safety}</Text>
                  </View>
                </Callout>
              </Marker>
            </React.Fragment>
          );
        })}
      </MapView>

      {/* 📌 Modal for selected polygon */}
      {selectedFeature && (
        <Modal
          transparent={true}
          animationType="slide"
          visible={true}
          onRequestClose={() => setSelectedFeature(null)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>{selectedFeature.name}</Text>
              <Text>Cost: {selectedFeature.cost}</Text>
              <Text>Popularity: {selectedFeature.popularity}</Text>
              <Text>Safety: {selectedFeature.safety}</Text>
              <Text>Description: {selectedFeature.description}</Text>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setSelectedFeature(null)}
              >
                <Text style={{ color: "white", fontWeight: "bold" }}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  searchContainer: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 8,
    padding: 5,
    zIndex: 999,
    elevation: 5,
    alignItems: "center",
  },
  searchBar: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    padding: 8,
    marginRight: 5,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  closeButton: {
    marginTop: 15,
    backgroundColor: "red",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
});
