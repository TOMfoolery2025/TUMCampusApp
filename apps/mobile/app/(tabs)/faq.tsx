import React, { useState, useRef, useEffect } from "react";
import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    Pressable,
    Animated,
    Easing,
    TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../hooks/useTheme";

const FAQ_ITEMS = [
    {
        category: "General",
        question: "What is this app about?",
        answer:
            "This app helps TUM students navigate the campus, find information and access important services.",
    },
    {
        category: "Accounts",
        question: "Do I need an account?",
        answer:
            "Some features work without login, but for personalized services you need to sign in with your TUM account.",
    },
    {
        category: "Support",
        question: "Who can I contact for support?",
        answer:
            "You can contact support via the “Help & Support” section in the app or send us an email.",
    },

    {
        category: "Privacy",
        question: "How is my data used?",
        answer:
            "We use minimal personal data required to provide services. Data is stored securely and not shared with third parties without consent.",
    },
    {
        category: "Offline",
        question: "Can I use the app offline?",
        answer:
            "Basic features like maps and saved documents can work offline after initial download, but live updates require an internet connection.",
    },
    {
        category: "Notifications",
        question: "How do I control notifications?",
        answer:
            "Manage notification preferences from the Settings screen. You can enable or disable categories such as news, events, and deadlines.",
    },
    {
        category: "Languages",
        question: "Is the app available in other languages?",
        answer:
            "The app currently supports English and German. Additional languages may be added in future releases.",
    },
    {
        category: "Feedback",
        question: "How can I send feedback or report bugs?",
        answer:
            "Use the Feedback option in the app menu or email our support address. Include steps to reproduce and screenshots when possible.",
    },
    {
        category: "Updates",
        question: "How often is the app updated?",
        answer:
            "We release regular updates with bug fixes and improvements. Major feature releases follow the academic term schedule.",
    },
    {
        category: "Compatibility",
        question: "Which devices are supported?",
        answer:
            "The app supports current and recent versions of iOS and Android. Older devices may experience degraded performance.",
    },
    {
        category: "Accounts",
        question: "How do I reset my password?",
        answer:
            'Use the "Forgot password" link on the sign-in screen to receive a password reset email. Follow the instructions to create a new password.',
    },
    {
        category: "Payments",
        question: "Are there any paid features?",
        answer:
            "Most features are free. If paid features are introduced, they will be clearly described and require explicit user consent before purchase.",
    },
    {
        category: "Terms",
        question: "Where can I find the terms of use?",
        answer:
            "Terms of use and the privacy policy are available in the About section of the app and on our website.",
    },
    {
        category: "WiFi",
        question: "How do I connect to the campus WiFi?",
        answer:
            'Select the network named "Campus-WiFi" or the university SSID, then sign in with your university username and password. For first-time setup you may need to follow the captive portal instructions or install a device certificate from the IT support page.',
    },
    {
        category: "WiFi",
        question: "I can\'t connect to WiFi — what should I try?",
        answer:
            "Restart WiFi on your device, forget the network and reconnect, and ensure your account credentials are correct. If the problem persists, check the IT status page for outages or contact campus IT with device type and error details.",
    },
    {
        category: "Library",
        question: "How do I borrow books from the library?",
        answer:
            "Use your university ID to check out books at the self-service kiosks or the circulation desk. Loan periods and renewal rules vary by item type; check the loan information on the library catalogue or ask staff for assistance.",
    },
    {
        category: "Library",
        question:
            "How can I access online journals and databases off campus?",
        answer:
            "Use the library's remote access (VPN or proxy) or log in via the library website with your university credentials to access subscribed journals and databases. If you have access issues, contact library support for help with authentication.",
    },
];

export default function FAQScreen() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    // same color system as other screens
    const bg = isDark ? "#1f2937" : "#cbd5ff";
    const cardBg = isDark ? "#111827" : "#ffffff";
    const titleColor = isDark ? "#e5e7eb" : "#003B8E";
    const textColor = isDark ? "#e5e7eb" : "#111827";
    const subText = isDark ? "#9ca3af" : "#4b5563";
    const borderColor = isDark ? "#374151" : "#d1d5db";

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleItem = (index: number) => {
        setOpenIndex((current) => (current === index ? null : index));
    };

    // theme toggle animation (same as others)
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
            {/* SAME theme toggle as profile/map/mensa */}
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

            <ScrollView contentContainerStyle={styles.container}>
                <Text style={[styles.title, { color: titleColor }]}>FAQ</Text>
                <Text style={[styles.subtitle, { color: subText }]}>
                    Answers to common questions about the app.
                </Text>

                {FAQ_ITEMS.map((item, index) => {
                    const isOpen = openIndex === index;

                    return (
                        <View
                            key={index}
                            style={[
                                styles.card,
                                {
                                    backgroundColor: cardBg,
                                    borderColor,
                                    shadowOpacity: isDark ? 0.25 : 0.12,
                                },
                            ]}
                        >
                            <Pressable
                                onPress={() => toggleItem(index)}
                                style={styles.questionRow}
                            >
                                <View style={{ flex: 1 }}>
                                    <Text
                                        style={[
                                            styles.category,
                                            { color: subText },
                                        ]}
                                    >
                                        {item.category}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.question,
                                            { color: textColor },
                                        ]}
                                    >
                                        {item.question}
                                    </Text>
                                </View>

                                <Ionicons
                                    name={isOpen ? "chevron-up" : "chevron-down"}
                                    size={20}
                                    color={subText}
                                />
                            </Pressable>

                            {isOpen && (
                                <Text
                                    style={[
                                        styles.answer,
                                        { color: textColor },
                                    ]}
                                >
                                    {item.answer}
                                </Text>
                            )}
                        </View>
                    );
                })}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        padding: 20,
        paddingBottom: 40,
    },
    // SAME toggle style as other screens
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
        fontWeight: "700",
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        marginBottom: 16,
    },
    card: {
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
    },
    questionRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    category: {
        fontSize: 12,
        marginBottom: 4,
    },
    question: {
        fontSize: 16,
        fontWeight: "600",
        flex: 1,
        paddingRight: 10,
    },
    answer: {
        marginTop: 8,
        fontSize: 14,
        lineHeight: 20,
    },
});