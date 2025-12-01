import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    StyleSheet,
    Image,
} from "react-native";
import { useTheme } from "../hooks/useTheme";
import { apiPost } from "../constants/api";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

const sunIcon = require("../assets/images/sun-outline.png");
const moonIcon = require("../assets/images/moon-outline.png");

export default function LoginScreen() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const bg = isDark ? "#1f2937" : "#cbd5ff";
    const title = isDark ? "#e5e7eb" : "#003B8E";

    const inputStyle = [
        styles.input,
        isDark && {
            backgroundColor: "#111827",
            color: "#e5e7eb",
            borderColor: "#374151",
        },
    ];

    const handleLogin = async () => {
        if (!firstName || !lastName || !password) {
            Alert.alert("Missing fields", "Please fill in name, last name and password.");
            return;
        }

        try {
            setLoading(true);

            const response = await apiPost("/auth/login", {
                firstName,
                lastName,
                password,
            });

            const token =
                response?.token ||
                response?.accessToken ||
                response?.access_token;

            if (!token) {
                Alert.alert("Error", "Logged in but no token returned.");
                return;
            }

            await AsyncStorage.setItem("authToken", token);

            router.replace("/(tabs)/Events");
        } catch (err: any) {
            Alert.alert("Login failed", err.message || "Invalid credentials");
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: bg }]}>
            {/* 🔙 Back Arrow */}
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.replace("/")}
            >
                <Ionicons
                    name="chevron-back"
                    size={28}
                    color={isDark ? "#e5e7eb" : "#003B8E"}
                />
            </TouchableOpacity>

            {/* 🌙 / ☀️ theme toggle */}
            <TouchableOpacity style={styles.themeToggle} onPress={toggleTheme}>
                <Image source={isDark ? sunIcon : moonIcon} style={styles.themeIcon} />
            </TouchableOpacity>

            <Text style={[styles.title, { color: title }]}>Log In</Text>

            <TextInput
                style={inputStyle}
                placeholder="Name"
                placeholderTextColor={isDark ? "#9ca3af" : "#666"}
                value={firstName}
                onChangeText={setFirstName}
            />
            <TextInput
                style={inputStyle}
                placeholder="Last name"
                placeholderTextColor={isDark ? "#9ca3af" : "#666"}
                value={lastName}
                onChangeText={setLastName}
            />
            <TextInput
                style={inputStyle}
                placeholder="Password"
                placeholderTextColor={isDark ? "#9ca3af" : "#666"}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            <TouchableOpacity
                style={[
                    styles.button,
                    isDark && { backgroundColor: "#111827" },
                    loading && { opacity: 0.7 },
                ]}
                activeOpacity={0.7}
                onPress={handleLogin}
                disabled={loading}
            >
                <Text style={[styles.buttonText, isDark && { color: "#e5e7eb" }]}>
                    {loading ? "Logging in..." : "Log In"}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 80,
        paddingHorizontal: 24,
        alignItems: "center",
        gap: 20,
    },
    backButton: {
        position: "absolute",
        top: 60,
        left: 20,
        padding: 6,
        borderRadius: 999,
    },
    themeToggle: {
        position: "absolute",
        top: 60,
        right: 20,
        padding: 6,
        backgroundColor: "rgba(255,255,255,0.7)",
        borderRadius: 999,
    },
    themeIcon: {
        width: 24,
        height: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: "800",
    },
    input: {
        width: "100%",
        borderWidth: 1,
        borderRadius: 14,
        padding: 14,
        backgroundColor: "#fff",
        borderColor: "#d1d5db",
        fontSize: 16,
    },
    button: {
        backgroundColor: "#ffffff",
        width: "100%",
        paddingVertical: 14,
        borderRadius: 18,
        alignItems: "center",
    },
    buttonText: {
        color: "#003B8E",
        fontSize: 18,
        fontWeight: "600",
    },
});
