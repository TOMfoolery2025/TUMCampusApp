// apps/mobile/app/(tabs)/mensa.tsx

import React, { useEffect, useMemo, useState, useCallback, useRef } from "react";
import {
    View,
    Text,
    ActivityIndicator,
    FlatList,
    RefreshControl,
    StyleSheet,
    TouchableOpacity,
    Animated,
    Easing,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getMensaMenu, MensaMeal } from "../../constants/api";
import { useTheme } from "../../hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";

// YYYY-MM-DD for backend
function toIsoDate(date: Date): string {
    const y = date.getFullYear();
    const m = `${date.getMonth() + 1}`.padStart(2, "0");
    const d = `${date.getDate()}`.padStart(2, "0");
    return `${y}-${m}-${d}`;
}

// DD.MM.YYYY for display
function formatGermanDate(date: Date): string {
    const d = `${date.getDate()}`.padStart(2, "0");
    const m = `${date.getMonth() + 1}`.padStart(2, "0");
    const y = date.getFullYear();
    return `${d}.${m}.${y}`;
}

export default function MensaScreen() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    // shared colors like profile/map
    const bg = isDark ? "#1f2937" : "#cbd5ff";
    const cardBg = isDark ? "#111827" : "#ffffff";
    const titleColor = isDark ? "#e5e7eb" : "#003B8E";
    const textColor = isDark ? "#e5e7eb" : "#111827";
    const subText = isDark ? "#9ca3af" : "#4b5563";
    const borderColor = isDark ? "#374151" : "#d1d5db";
    const accent = "#003B8E";

    // dark-mode toggle animation (same as map)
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

    // 0 = today, +1 = tomorrow, etc.
    const [dayOffset, setDayOffset] = useState(0);
    const [meals, setMeals] = useState<MensaMeal[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const selectedDate = useMemo(() => {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        d.setDate(d.getDate() + dayOffset);
        return d;
    }, [dayOffset]);

    const loadMenu = useCallback(async (date: Date) => {
        try {
            setError(null);
            const iso = toIsoDate(date);
            console.log("Loading mensa menu for", iso);
            const data = await getMensaMenu(iso);
            setMeals(data);
        } catch (err: any) {
            console.log("Mensa load error:", err);
            setError(err.message ?? "Fehler beim Laden des Mensa-Plans");
            setMeals([]);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        setLoading(true);
        loadMenu(selectedDate);
    }, [selectedDate, loadMenu]);

    const onRefresh = () => {
        setRefreshing(true);
        loadMenu(selectedDate);
    };

    const changeDay = (delta: number) => {
        setDayOffset((prev) => {
            const next = prev + delta;
            console.log("Change day offset:", prev, "→", next);
            return next;
        });
    };

    const germanDateStr = formatGermanDate(selectedDate);

    const renderHeader = () => (
        <View style={styles.headerWrapper}>
            <Text style={[styles.screenTitle, { color: titleColor }]}>
                Mensa Speiseplan
            </Text>

            <View style={styles.dateControlsRow}>
                <TouchableOpacity
                    onPress={() => changeDay(-1)}
                    style={[
                        styles.navButton,
                        {
                            borderColor,
                            backgroundColor: isDark ? "#111827" : "#f3f4f6",
                        },
                    ]}
                    activeOpacity={0.7}
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                    <Text
                        style={[
                            styles.navButtonText,
                            { color: textColor },
                        ]}
                    >
                        ◀
                    </Text>
                </TouchableOpacity>

                <View style={styles.dateContainer}>
                    <Text style={[styles.dateLabel, { color: subText }]}>
                        Speiseplan für
                    </Text>
                    <Text style={[styles.dateText, { color: titleColor }]}>
                        {germanDateStr}
                    </Text>
                    <Text style={[styles.dateOffsetHint, { color: subText }]}>
                        {dayOffset === 0
                            ? "Heute"
                            : dayOffset > 0
                                ? `In ${dayOffset} Tag(en)`
                                : `${Math.abs(dayOffset)} Tag(e) zurück`}
                    </Text>
                </View>

                <TouchableOpacity
                    onPress={() => changeDay(1)}
                    style={[
                        styles.navButton,
                        {
                            borderColor,
                            backgroundColor: isDark ? "#111827" : "#f3f4f6",
                        },
                    ]}
                    activeOpacity={0.7}
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                    <Text
                        style={[
                            styles.navButtonText,
                            { color: textColor },
                        ]}
                    >
                        ▶
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    // ---------- LOADING STATE ----------
    if (loading) {
        return (
            <SafeAreaView
                style={[styles.safeArea, { backgroundColor: bg }]}
            >
                {/* SAME TOGGLE AS MAP */}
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

                <View style={styles.center}>
                    <ActivityIndicator />
                    <Text
                        style={[
                            styles.infoText,
                            { color: textColor },
                        ]}
                    >
                        Lade Mensa-Plan…
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    // ---------- MAIN RENDER ----------
    return (
        <SafeAreaView
            style={[styles.safeArea, { backgroundColor: bg }]}
        >
            {/* SAME TOGGLE AS MAP */}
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

            {error ? (
                <View style={styles.center}>
                    {renderHeader()}
                    <Text
                        style={[
                            styles.infoText,
                            { color: "red", marginTop: 16 },
                        ]}
                    >
                        {error}
                    </Text>
                    <Text
                        style={[
                            styles.link,
                            { marginTop: 8, color: accent },
                        ]}
                        onPress={() => loadMenu(selectedDate)}
                    >
                        Erneut versuchen
                    </Text>
                </View>
            ) : meals.length === 0 ? (
                <View style={styles.center}>
                    {renderHeader()}
                    <Text
                        style={[
                            styles.infoText,
                            { marginTop: 16, color: textColor },
                        ]}
                    >
                        Die Mensa scheint an diesem Tag geschlossen zu sein.
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={meals}
                    keyExtractor={(item) => item.id}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            tintColor={isDark ? "#fff" : undefined}
                        />
                    }
                    contentContainerStyle={styles.listContainer}
                    ListHeaderComponent={renderHeader}
                    renderItem={({ item }) => (
                        <View
                            style={[
                                styles.card,
                                {
                                    backgroundColor: cardBg,
                                    borderColor,
                                    shadowOpacity: isDark ? 0.25 : 0.12,
                                },
                            ]}
                        >
                            <Text
                                style={[
                                    styles.title,
                                    { color: textColor },
                                ]}
                            >
                                {item.title}
                            </Text>
                            <Text
                                style={[
                                    styles.category,
                                    { color: subText },
                                ]}
                            >
                                {item.category}
                            </Text>

                            <View style={styles.priceRow}>
                                <Text
                                    style={[
                                        styles.priceText,
                                        { color: textColor },
                                    ]}
                                >
                                    Studierende:{" "}
                                    {item.priceStudent != null
                                        ? item.priceStudent.toFixed(2)
                                        : "-"}{" "}
                                    €
                                </Text>
                                <Text
                                    style={[
                                        styles.priceText,
                                        { color: textColor },
                                    ]}
                                >
                                    Bedienstete:{" "}
                                    {item.priceStaff != null
                                        ? item.priceStaff.toFixed(2)
                                        : "-"}{" "}
                                    €
                                </Text>
                                <Text
                                    style={[
                                        styles.priceText,
                                        { color: textColor },
                                    ]}
                                >
                                    Gäste:{" "}
                                    {item.priceGuest != null
                                        ? item.priceGuest.toFixed(2)
                                        : "-"}{" "}
                                    €
                                </Text>
                            </View>

                            <View style={styles.tagsRow}>
                                {item.isVegetarian && (
                                    <Text style={styles.tag}>Vegetarisch</Text>
                                )}
                                {item.isVegan && (
                                    <Text style={styles.tag}>Vegan</Text>
                                )}
                            </View>
                        </View>
                    )}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    // EXACTLY LIKE MAP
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

    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    infoText: {
        marginTop: 8,
        fontSize: 16,
        textAlign: "center",
    },
    link: {
        textDecorationLine: "underline",
    },

    headerWrapper: {
        paddingTop: 70, // leaves space under toggle
        paddingBottom: 12,
    },
    screenTitle: {
        fontSize: 24,
        fontWeight: "800",
        textAlign: "center",
        marginBottom: 8,
    },
    dateControlsRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 32,
    },
    dateContainer: {
        alignItems: "center",
    },
    dateLabel: {
        fontSize: 12,
    },
    dateText: {
        fontSize: 16,
        fontWeight: "600",
    },
    dateOffsetHint: {
        marginTop: 2,
        fontSize: 11,
    },
    navButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    navButtonText: {
        fontSize: 20,
        fontWeight: "600",
    },

    listContainer: {
        paddingHorizontal: 16,
        paddingBottom: 32,
    },
    card: {
        marginBottom: 16,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 2,
        elevation: 2,
    },
    title: {
        fontSize: 18,
        fontWeight: "600",
    },
    category: {
        marginTop: 4,
        fontSize: 12,
    },
    priceRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginTop: 12,
        gap: 4,
    },
    priceText: {
        fontSize: 12,
    },
    tagsRow: {
        flexDirection: "row",
        marginTop: 8,
    },
    tag: {
        fontSize: 11,
        color: "green",
        marginRight: 8,
    },
});
