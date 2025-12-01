// apps/mobile/app/(tabs)/map.tsx

import React, { useRef, useEffect } from "react";
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    Animated,
    Easing,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";

// --- MARKERS ---
const markers = [
    {
        id: 1,
        title: "BildungsCampus Mensa",
        description: "This is the location of the Mensa.",
        coords: { latitude: 49.14839332079719, longitude: 9.215876571460461 },
    },
    {
        id: 2,
        title: "Parking Garage",
        description: "BildungsCampus Parking Garage",
        coords: { latitude: 49.1488, longitude: 9.2145 },
    },
    {
        id: 3,
        title: "AULA Biludngscampus - Building H",
        description: "AULA Biludngscampus - Building H",
        coords: { latitude: 49.147915626624815, longitude: 9.215854187875909 },
    },
    {
        id: 4,
        title: "aim - Academy for Innovative Education and Management Heilbronn-Franken",
        description: "AIM Heilbron Franken",
        coords: { latitude: 49.148097461325996, longitude: 9.21507189048959 },
    },
    {
        id: 5,
        title: "Technical University of Munich - Campus Heilbronn",
        description: "Technical University of Munich",
        coords: { latitude: 49.14850624630355, longitude: 9.215187225486526 },
    },
    {
        id: 6,
        title: "Cafeteria Bildungscampus",
        description: "Cafeteria Bildungscampus",
        coords: { latitude: 49.14874134000438, longitude: 9.216109905383371 },
    },
    {
        id: 7,
        title: "Duale Hochschule Baden-Württemberg - CAS",
        description: "DHBW CAS Heilbronn",
        coords: { latitude: 49.14903608276251, longitude: 9.216286931174078 },
    },
    {
        id: 8,
        title: "HHN - Building N",
        description: "HHN - building N",
        coords: { latitude: 49.14889572928847, longitude: 9.216860923888971 },
    },
    {
        id: 9,
        title: "Bibliothek LIV",
        description: "Library LIV",
        coords: { latitude: 49.14959047509798, longitude: 9.216598067412058 },
    },
    {
        id: 10,
        title: "HHN - Gebäude S",
        description: "HHN - Gebäude S",
        coords: { latitude: 49.14998345832157, longitude: 9.216839466236216 },
    },
    {
        id: 11,
        title: "Hochschule Heilbronn - building T",
        description: "Building T",
        coords: { latitude: 49.14962205423037, longitude: 9.217660222174333 },
    },
    {
        id: 12,
        title: "Parking Garage Campus East",
        description: "Parking Garage Campus East",
        coords: { latitude: 49.148192993013566, longitude: 9.21753825421882 },
    },
    {
        id: 13,
        title: "FORUM Bildungscampus Heilbronn - Gebäude A",
        description: "FORUM A",
        coords: { latitude: 49.14693328491985, longitude: 9.216991083593408 },
    },
    {
        id: 14,
        title: "TUM Campus Heilbronn - School of CIT & Management",
        description: "TUM Campus Heilbronn - CIT & Management",
        coords: { latitude: 49.14672976361546, longitude: 9.217457787950377 },
    },
    {
        id: 15,
        title: "DHBW Heilbronn",
        description: "DHBW Heilbronn",
        coords: { latitude: 49.14711040816877, longitude: 9.218525174488764 },
    },
];

export default function MapScreen() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    // --- Theme colors (same as ProfileScreen) ---
    const bg = isDark ? "#1f2937" : "#cbd5ff";
    const cardBg = isDark ? "#111827" : "#ffffff";
    const titleColor = isDark ? "#e5e7eb" : "#003B8E";
    const subText = isDark ? "#9ca3af" : "#4b5563";
    const borderColor = isDark ? "#374151" : "#d1d5db";

    // --- Dark mode icon spin animation ---
    const spinValue = useRef(new Animated.Value(isDark ? 1 : 0)).current;

    useEffect(() => {
        Animated.timing(spinValue, {
            toValue: isDark ? 1 : 0,
            duration: 260,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
        }).start();
    }, [isDark, spinValue]);

    const spin = spinValue.interpolate({
        inputRange: [0, 1],
        outputRange: ["0deg", "180deg"],
    });

    return (
        <SafeAreaView style={[styles.safeArea, { backgroundColor: bg }]}>
            {/* ---------- THEME TOGGLE BUTTON ---------- */}
            <TouchableOpacity
                style={[
                    styles.themeToggle,
                    {
                        backgroundColor: isDark
                            ? "rgba(15,23,42,0.98)"
                            : "rgba(255,255,255,0.98)",
                        borderColor: isDark ? "#facc15" : "#0f172a",
                    },
                ]}
                onPress={toggleTheme}
            >
                <Animated.View style={{ transform: [{ rotate: spin }] }}>
                    <Ionicons
                        name={isDark ? "sunny" : "moon"}
                        size={24}
                        color={isDark ? "#facc15" : "#0f172a"}
                    />
                </Animated.View>
            </TouchableOpacity>

            {/* ---------- HEADER ---------- */}
            <Text style={[styles.title, { color: titleColor }]}>Map</Text>
            <Text style={[styles.subtitle, { color: subText }]}>
                Explore the Bildungscampus.
            </Text>

            {/* ---------- MAP CONTAINER ---------- */}
            <View
                style={[
                    styles.mapContainer,
                    {
                        backgroundColor: cardBg,
                        borderColor,
                        shadowOpacity: isDark ? 0.25 : 0.12,
                    },
                ]}
            >
                <MapView
                    style={styles.map}
                    provider="google"
                    mapType="satellite"
                    initialRegion={{
                        latitude: 49.14839,
                        longitude: 9.21587,
                        latitudeDelta: 0.01,
                        longitudeDelta: 0.01,
                    }}
                >
                    {markers.map((m) => (
                        <Marker
                            key={m.id}
                            coordinate={m.coords}
                            title={m.title}
                            description={m.description}
                        />
                    ))}
                </MapView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },

    // brighter, bigger, contrasted toggle (same idea as in mensa.tsx)
    themeToggle: {
        position: "absolute",
        top: 54,
        right: 20,
        padding: 8,
        borderRadius: 999,
        borderWidth: 1,
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        zIndex: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: "800",
        marginTop: 70, // prevents overlap with toggle
        paddingHorizontal: 16,
    },
    subtitle: {
        fontSize: 14,
        marginTop: 4,
        marginBottom: 8,
        paddingHorizontal: 16,
    },

    mapContainer: {
        flex: 1,
        borderRadius: 20,
        overflow: "hidden",
        marginHorizontal: 16,
        marginBottom: 16,
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 10,
        elevation: 4,
    },

    map: {
        flex: 1,
    },
});
