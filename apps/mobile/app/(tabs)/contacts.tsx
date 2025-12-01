// apps/mobile/app/(tabs)/contacts.tsx  (or whatever your path is)

import React, { useRef, useEffect } from "react";
import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    Pressable,
    Linking,
    Animated,
    Easing,
    TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../hooks/useTheme";

type ContactLink = {
    label: string;
    url: string;
};

const CONTACT_SECTIONS: { title: string; items: ContactLink[] }[] = [
    {
        title: "General & Permissions",
        items: [
            {
                label: "General inquiries and about photo & filming permits",
                url: "https://bildungscampus.hn/en/contact-form-general-permits",
            },
        ],
    },
    {
        title: "Campus Services",
        items: [
            {
                label: "Campus Service Desk (for CampusCard holders)",
                url: "https://work.bildungscampus.life/servicedesk/customer/portal/11/group/22?groupId=22",
            },
            {
                label: "In case of damage & malfunction",
                url: "https://bildungscampus.hn/en/contact-form-damage-malfunction",
            },
            {
                label: "Topics concerning your CampusCard – General",
                url: "https://bildungscampus.hn/en/contact-form-campuscard-general",
            },
            {
                label: "CampusCard – Discrepancies in booking or billing",
                url: "https://bildungscampus.hn/en/contact-form-cc-discrepancies",
            },
        ],
    },
    {
        title: "Events & Outdoor Areas",
        items: [
            {
                label: "Event inquiries & use of outdoor areas",
                url: "https://bildungscampus.hn/en/contact-form-general-permits",
            },
        ],
    },
    {
        title: "Student Housing",
        items: [
            {
                label: "Information about the W|27 student accommodation",
                url: "https://www.apartments-hn.de/en/faq",
            },
        ],
    },
    {
        title: "Parking",
        items: [
            {
                label: "Questions about long-term parking in Parkhaus experimenta",
                url: "https://bildungscampus.hn/en/contact-form-permanent-parking-experimenta",
            },
        ],
    },
];

export default function ContactsScreen() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    // same palette as other screens
    const bg = isDark ? "#1f2937" : "#cbd5ff";
    const cardBg = isDark ? "#111827" : "#ffffff";
    const titleColor = isDark ? "#e5e7eb" : "#003B8E";
    const textColor = isDark ? "#e5e7eb" : "#111827";
    const subText = isDark ? "#9ca3af" : "#4b5563";
    const borderColor = isDark ? "#374151" : "#d1d5db";
    const accent = "#003B8E";

    // theme toggle animation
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
            {/* SAME theme toggle as profile/map/mensa/faq */}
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
                <Text style={[styles.title, { color: titleColor }]}>
                    Contact
                </Text>

                <Text style={[styles.description, { color: textColor }]}>
                    If you have any questions, please get in touch with the
                    relevant contact person directly. If you are in possession
                    of a CampusCard, please use our{" "}
                    <Text
                        style={[styles.link, { color: accent }]}
                        onPress={() =>
                            Linking.openURL(
                                "https://work.bildungscampus.life/servicedesk/customer/portal/11/group/22?groupId=22"
                            )
                        }
                    >
                        Campus Service Desk
                    </Text>
                    .
                </Text>

                {CONTACT_SECTIONS.map((section) => (
                    <View key={section.title} style={styles.section}>
                        <Text
                            style={[
                                styles.sectionTitle,
                                { color: subText },
                            ]}
                        >
                            {section.title}
                        </Text>

                        {section.items.map((item) => (
                            <Pressable
                                key={item.url}
                                onPress={() => Linking.openURL(item.url)}
                                style={({ pressed }) => [
                                    styles.item,
                                    {
                                        backgroundColor: cardBg,
                                        borderColor,
                                        shadowOpacity: isDark ? 0.25 : 0.12,
                                    },
                                    pressed && { opacity: 0.7 },
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.itemText,
                                        { color: textColor },
                                    ]}
                                >
                                    {item.label}
                                </Text>
                                <Ionicons
                                    name="chevron-forward"
                                    size={18}
                                    color={subText}
                                />
                            </Pressable>
                        ))}
                    </View>
                ))}

                <View style={styles.section}>
                    <Text
                        style={[
                            styles.sectionTitle,
                            { color: subText },
                        ]}
                    >
                        Other Topics
                    </Text>

                    <Text
                        style={[
                            styles.text,
                            { color: textColor },
                        ]}
                    >
                        Schwarz Campus Service GmbH & Co. KG{"\n"}
                        Stiftsbergstraße 1{"\n"}
                        74172 Neckarsulm{"\n\n"}
                        <Text
                            style={[styles.link, { color: accent }]}
                            onPress={() =>
                                Linking.openURL("tel:+4971311548154")
                            }
                        >
                            +49 7131 154 8 154
                        </Text>
                        {"\n"}
                        <Text
                            style={[styles.link, { color: accent }]}
                            onPress={() =>
                                Linking.openURL("mailto:info@bildungscampus.hn")
                            }
                        >
                            info@bildungscampus.hn
                        </Text>
                    </Text>
                </View>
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
        marginBottom: 12,
        marginTop: 20,
    },
    description: {
        fontSize: 15,
        marginBottom: 20,
        lineHeight: 20,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: "600",
        textTransform: "uppercase",
        marginBottom: 8,
    },
    item: {
        padding: 12,
        borderRadius: 12,
        marginBottom: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
    },
    itemText: {
        fontSize: 16,
        fontWeight: "500",
        flex: 1,
    },
    text: {
        fontSize: 15,
        lineHeight: 20,
    },
    link: {
        textDecorationLine: "underline",
    },
});