import React, { useEffect, useRef } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    Animated,
} from "react-native";
import { router } from "expo-router";
import { useTheme } from "../hooks/useTheme";

const sunIcon = require("../assets/images/sun-outline.png");
const moonIcon = require("../assets/images/moon-outline.png");

export default function Home() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    const bg = isDark ? "#1f2937" : "#cbd5ff";
    const title = isDark ? "#e5e7eb" : "#003B8E";
    const subtitle = isDark ? "#d1d5db" : "#003B8E";

    // animations
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(20)).current;
    const iconScale = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();
    }, [fadeAnim, translateY]);

    const handleToggleTheme = () => {
        Animated.sequence([
            Animated.timing(iconScale, {
                toValue: 0.9,
                duration: 80,
                useNativeDriver: true,
            }),
            Animated.timing(iconScale, {
                toValue: 1,
                duration: 80,
                useNativeDriver: true,
            }),
        ]).start();
        toggleTheme();
    };

    return (
        <View style={{ flex: 1, backgroundColor: bg }}>
            <View style={styles.container}>
                {/* theme toggle */}
                <Animated.View
                    style={[
                        styles.themeToggle,
                        { transform: [{ scale: iconScale }] },
                    ]}
                >
                    <TouchableOpacity onPress={handleToggleTheme}>
                        <Image
                            source={isDark ? sunIcon : moonIcon}
                            style={styles.themeIcon}
                        />
                    </TouchableOpacity>
                </Animated.View>

                {/* animated content */}
                <Animated.View
                    style={{
                        alignItems: "center",
                        opacity: fadeAnim,
                        transform: [{ translateY }],
                    }}
                >
                    <Text style={[styles.title, { color: title }]}>
                        TUM Campus App
                    </Text>
                    <Text style={[styles.subtitle, { color: subtitle }]}>
                        Welcome!
                    </Text>

                    <TouchableOpacity
                        style={[
                            styles.button,
                            isDark && { backgroundColor: "#111827" },
                        ]}
                        activeOpacity={0.7}
                        onPress={() => router.push("/login")}
                    >
                        <Text
                            style={[
                                styles.buttonText,
                                isDark && { color: "#e5e7eb" },
                            ]}
                        >
                            Log In
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.button,
                            isDark && { backgroundColor: "#111827" },
                        ]}
                        activeOpacity={0.7}
                        onPress={() => router.push("/signup")}
                    >
                        <Text
                            style={[
                                styles.buttonText,
                                isDark && { color: "#e5e7eb" },
                            ]}
                        >
                            Sign Up
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => router.push("/forgot" as any)}
                        activeOpacity={0.7}
                    >
                        <Text
                            style={[
                                styles.forgotText,
                                isDark && { color: "#a5b4fc" },
                            ]}
                        >
                            Forgot password?
                        </Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    themeToggle: {
        position: "absolute",
        top: 60,
        right: 20,
        padding: 6,
        backgroundColor: "rgba(255,255,255,0.7)",
        borderRadius: 999,
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 4,
    },
    themeIcon: { width: 26, height: 26 },
    title: {
        fontSize: 36,
        fontWeight: "800",
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 18,
        marginBottom: 20,
    },
    button: {
        backgroundColor: "#ffffff",
        width: 220,
        paddingVertical: 14,
        borderRadius: 18,
        alignItems: "center",
        marginBottom: 10,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 6,
        elevation: 6,
    },
    buttonText: {
        color: "#003B8E",
        fontWeight: "bold",
        fontSize: 17,
    },
    forgotText: {
        marginTop: 10,
        color: "#003B8E",
        fontSize: 15,
        textDecorationLine: "underline",
    },
});
