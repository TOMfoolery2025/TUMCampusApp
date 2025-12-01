// apps/mobile/app/(tabs)/Events/index.tsx
import React, { useState, useRef, useMemo } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Linking,
    Animated,
    Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { eventsData, EventDetails } from "../../data/eventsData";
import { useTheme } from "../../../hooks/useTheme";

const rawScreenWidth = Dimensions.get("window").width;
const horizontalPadding = 16;
const screenWidth = rawScreenWidth - horizontalPadding * 2;
const cardWidth = screenWidth * 0.82;
const snapInterval = cardWidth + 16;

// NOTE: file is at apps/mobile/app/(tabs)/Events/index.tsx
// images are at apps/mobile/assets/images/...
const sunIcon = require("../../../assets/images/sun-outline.png");
const moonIcon = require("../../../assets/images/moon-outline.png");

type WeekDay = { key: string; label: string; dateLabel: string; iso: string };

export default function EventsScreen() {
    const router = useRouter();

    // ----- THEME -----
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    // softened dark mode
    const bg = isDark ? "#111827" : "#cbd5ff";
    const titleColor = isDark ? "#e5e7eb" : "#111827";
    const cardBg = isDark ? "#020617" : "#ffffff";
    const textSubtle = isDark ? "#9ca3af" : "#555";

    const toggleScale = useRef(new Animated.Value(1)).current;

    const handleToggleTheme = () => {
        Animated.sequence([
            Animated.spring(toggleScale, {
                toValue: 0.85,
                useNativeDriver: true,
            }),
            Animated.spring(toggleScale, {
                toValue: 1,
                friction: 5,
                useNativeDriver: true,
            }),
        ]).start();
        toggleTheme();
    };

    // ----- TOP CAROUSEL -----
    const featuredEvents: EventDetails[] = eventsData.filter(
        (e) => e.category === "featured"
    );
    const [activeIndex, setActiveIndex] = useState(0);

    // ----- SPORTS WEEKLY CALENDAR -----
    const [weekOffset, setWeekOffset] = useState(0); // 0 = this week

    const demoSportsEvents = [
        { dayIndex: 0, id: "basketball-training" },
        { dayIndex: 0, id: "yoga-session" },
        { dayIndex: 1, id: "football-training" },
        { dayIndex: 2, id: "volleyball-training" },
        { dayIndex: 3, id: "swimming-session" },
        { dayIndex: 4, id: "badminton-club" },
        { dayIndex: 5, id: "climbing-session" },
        { dayIndex: 6, id: "running-group" },
    ];

    const weekDays: WeekDay[] = useMemo(() => {
        const today = new Date();
        const day = today.getDay(); // 0=Sun...6=Sat
        const diffToMonday = (day + 6) % 7;
        const monday = new Date(today);
        monday.setHours(0, 0, 0, 0);
        monday.setDate(today.getDate() - diffToMonday + weekOffset * 7);

        const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

        const days: WeekDay[] = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date(monday);
            d.setDate(monday.getDate() + i);
            const dd = String(d.getDate()).padStart(2, "0");
            const mm = String(d.getMonth() + 1).padStart(2, "0");
            const iso = d.toISOString().slice(0, 10);
            days.push({
                key: labels[i].toLowerCase(),
                label: labels[i],
                dateLabel: `${dd}.${mm}`,
                iso,
            });
        }
        return days;
    }, [weekOffset]);

    const todayISO = new Date().toISOString().slice(0, 10);
    const weekRangeLabel =
        weekDays.length === 7
            ? `${weekDays[0].dateLabel} – ${weekDays[6].dateLabel}`
            : "";

    // ----- USER EVENTS -----
    const userEvents: EventDetails[] = eventsData.filter(
        (e) => e.category === "user"
    );

    const openRegistration = (event: EventDetails) => {
        const url = "https://www.tsg-heilbronn.de/de/sportangebot/tum-sport/";
        Linking.openURL(url);
    };

    const handleOpenEvent = (id: string) => {
        router.push({
            pathname: "/Events/[id]" as any,
            params: { id },
        });
    };

    return (
        <SafeAreaView style={[styles.safeArea, { backgroundColor: bg }]}>
            {/* HEADER ROW: title + theme toggle */}
            <View style={styles.headerRow}>
                <Text style={[styles.title, { color: titleColor }]}>Events</Text>

                <TouchableOpacity
                    onPress={handleToggleTheme}
                    activeOpacity={0.8}
                    style={styles.themeToggle}
                >
                    <Animated.View style={{ transform: [{ scale: toggleScale }] }}>
                        <Image
                            source={isDark ? sunIcon : moonIcon}
                            style={[
                                styles.themeIcon,
                                {
                                    tintColor: isDark ? "#fde68a" : "#1f2937",
                                },
                            ]}
                        />
                    </Animated.View>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* TOP: SWIPABLE FEATURED EVENTS */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    decelerationRate="fast"
                    snapToInterval={snapInterval}
                    snapToAlignment="center"
                    bounces={false}
                    contentContainerStyle={{
                        paddingHorizontal: (screenWidth - cardWidth) / 2,
                    }}
                    style={styles.horizontalScroller}
                    scrollEventThrottle={16}
                    onScroll={(e) => {
                        const offsetX = e.nativeEvent.contentOffset.x;
                        let index = Math.round(offsetX / snapInterval);
                        if (index < 0) index = 0;
                        if (index >= featuredEvents.length)
                            index = featuredEvents.length - 1;
                        setActiveIndex(index);
                    }}
                >
                    {featuredEvents.map((event, index) => {
                        const isActive = index === activeIndex;
                        return (
                            <TouchableOpacity
                                key={event.id}
                                activeOpacity={0.9}
                                onPress={() => handleOpenEvent(event.id)}
                            >
                                <Animated.View
                                    style={[
                                        styles.eventCard,
                                        {
                                            backgroundColor:
                                                index === 0
                                                    ? "#FF6B6B"
                                                    : index === 1
                                                        ? "#4ECDC4"
                                                        : index === 2
                                                            ? "#1A535C"
                                                            : "#FFE66D",
                                            transform: [
                                                { scale: isActive ? 1 : 0.94 },
                                                { translateY: isActive ? 0 : 6 },
                                            ],
                                        },
                                    ]}
                                >
                                    <Text style={styles.eventName}>{event.title}</Text>
                                    <Text style={styles.eventDateShort}>
                                        {event.date} · {event.time}
                                    </Text>
                                    <Text style={styles.eventLocation}>{event.location}</Text>
                                </Animated.View>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                {/* DOTS UNDER CAROUSEL */}
                <View className="dots" style={styles.dotsContainer}>
                    {featuredEvents.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                index === activeIndex && styles.dotActive,
                            ]}
                        />
                    ))}
                </View>

                {/* SPORTS SECTION */}
                <Text style={[styles.sectionTitle, { color: titleColor }]}>
                    Sports this week
                </Text>

                <View style={styles.weekHeader}>
                    <TouchableOpacity
                        style={styles.weekArrow}
                        onPress={() => setWeekOffset((prev) => prev - 1)}
                    >
                        <Text style={styles.weekArrowText}>{"<"}</Text>
                    </TouchableOpacity>

                    <Text style={[styles.weekHeaderText, { color: titleColor }]}>
                        {weekRangeLabel}
                    </Text>

                    <TouchableOpacity
                        style={styles.weekArrow}
                        onPress={() => setWeekOffset((prev) => prev + 1)}
                    >
                        <Text style={styles.weekArrowText}>{">"}</Text>
                    </TouchableOpacity>
                </View>

                <View
                    style={[
                        styles.calendarWrapper,
                        { backgroundColor: isDark ? "#0b1220" : "#eef2ff" },
                    ]}
                >
                    {weekDays.map((day, index) => (
                        <View
                            key={day.key}
                            style={[
                                styles.calendarRow,
                                day.iso === todayISO && styles.calendarRowToday,
                            ]}
                        >
                            {/* LEFT: DAY */}
                            <View style={styles.calendarDay}>
                                <Text
                                    style={[
                                        styles.calendarDayName,
                                        { color: titleColor },
                                        day.iso === todayISO && styles.calendarDayNameToday,
                                    ]}
                                >
                                    {day.label}
                                </Text>
                                <Text
                                    style={[
                                        styles.calendarDayDate,
                                        { color: textSubtle },
                                        day.iso === todayISO && styles.calendarDayDateToday,
                                    ]}
                                >
                                    {day.dateLabel}
                                </Text>
                            </View>

                            {/* MIDDLE: LINE */}
                            <View style={styles.calendarVerticalLine} />

                            {/* RIGHT: EVENTS */}
                            <View style={styles.calendarDayEventsRow}>
                                {demoSportsEvents
                                    .filter((ev) => ev.dayIndex === index)
                                    .map((ev, evIndex) => {
                                        const sport = eventsData.find(
                                            (e) => e.id === ev.id
                                        ) as EventDetails | undefined;
                                        if (!sport) return null;
                                        return (
                                            <TouchableOpacity
                                                key={evIndex}
                                                style={styles.sportEventChip}
                                                onPress={() => handleOpenEvent(sport.id)}
                                                onLongPress={() => openRegistration(sport)}
                                            >
                                                <Text style={styles.sportEventName}>
                                                    {sport.title}
                                                </Text>
                                                <Text style={styles.sportEventTime}>
                                                    {sport.time}
                                                </Text>
                                            </TouchableOpacity>
                                        );
                                    })}
                            </View>
                        </View>
                    ))}
                </View>

                {/* USER EVENTS */}
                <Text
                    style={[
                        styles.sectionTitle,
                        { color: titleColor, marginTop: 28 }, // extra space from sports section
                    ]}
                >
                    User events
                </Text>

                {userEvents.map((ev) => (
                    <TouchableOpacity
                        key={ev.id}
                        activeOpacity={0.85}
                        onPress={() => handleOpenEvent(ev.id)}
                    >
                        <View
                            style={[
                                styles.userEventBox,
                                {
                                    backgroundColor: cardBg,
                                    borderColor: isDark ? "#1f2937" : "#f0f0f0",
                                },
                            ]}
                        >
                            <Text
                                style={[styles.userEventTitle, { color: titleColor }]}
                            >
                                {ev.title}
                            </Text>
                            <Text
                                style={[styles.userEventMeta, { color: textSubtle }]}
                            >
                                {ev.date} · {ev.time} · {ev.location}
                            </Text>
                            <Text
                                style={[
                                    styles.userEventCreatedBy,
                                    { color: textSubtle },
                                ]}
                            >
                                Created by community
                            </Text>
                        </View>
                    </TouchableOpacity>
                ))}

                <TouchableOpacity
                    style={styles.createEventButton}
                    onPress={() => {
                        router.push("/Events/create")
                    }}
                >
                    <Text style={styles.createEventButtonText}>
                        Create your own event
                    </Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

// ---------- STYLES ----------
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: horizontalPadding,
        paddingBottom: 140,
    },

    headerRow: {
        paddingHorizontal: horizontalPadding,
        paddingTop: 8,
        paddingBottom: 4,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    title: {
        fontSize: 32,
        fontWeight: "800",
    },

    themeToggle: {
        padding: 6,
        borderRadius: 999,
        backgroundColor: "rgba(148,163,184,0.6)", // grey circle you see
    },
    themeIcon: {
        width: 22,
        height: 22,
        resizeMode: "contain",
    },

    horizontalScroller: {
        marginTop: 4,
        marginBottom: 8,
    },
    eventCard: {
        width: cardWidth,
        height: cardWidth * 0.9,
        borderRadius: 28,
        justifyContent: "center",
        paddingHorizontal: 22,
        shadowColor: "#000",
        shadowOpacity: 0.18,
        shadowOffset: { width: 0, height: 10 },
        shadowRadius: 18,
        elevation: 4,
        marginHorizontal: 8,
    },
    eventName: {
        fontSize: 24,
        fontWeight: "800",
        color: "#fff",
        marginBottom: 8,
    },
    eventDateShort: {
        fontSize: 16,
        color: "#fefefe",
    },
    eventLocation: {
        fontSize: 14,
        color: "#fefefe",
        marginTop: 4,
    },

    dotsContainer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 4,
        marginBottom: 12,
    },
    dot: {
        width: 7,
        height: 7,
        borderRadius: 3.5,
        backgroundColor: "#d0d4ff",
        marginHorizontal: 4,
        opacity: 0.5,
    },
    dotActive: {
        width: 9,
        height: 9,
        borderRadius: 4.5,
        backgroundColor: "#4c6fff",
        opacity: 1,
    },

    sectionTitle: {
        marginTop: 12,
        fontSize: 24,
        fontWeight: "700",
    },

    weekHeader: {
        marginTop: 8,
        marginBottom: 8,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    weekHeaderText: {
        fontSize: 16,
        fontWeight: "600",
    },
    weekArrow: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#d0d4ff",
        alignItems: "center",
        justifyContent: "center",
    },
    weekArrowText: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#4c6fff",
    },

    calendarWrapper: {
        marginTop: 4,
        borderRadius: 20,
        overflow: "hidden",
    },
    calendarRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#d0d4ff",
    },
    calendarRowToday: {
        backgroundColor: "#d3ddff",
    },
    calendarDay: {
        width: 80,
    },
    calendarDayName: {
        fontWeight: "bold",
        fontSize: 16,
    },
    calendarDayNameToday: {
        color: "#1d2d5f",
        fontWeight: "800",
    },
    calendarDayDate: {
        fontSize: 12,
        marginTop: 2,
    },
    calendarDayDateToday: {
        color: "#1d2d5f",
    },
    calendarVerticalLine: {
        width: 2,
        backgroundColor: "#c0c4ff",
        marginHorizontal: 8,
        alignSelf: "stretch",
    },
    calendarDayEventsRow: {
        flex: 1,
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        minHeight: 30,
    },
    sportEventChip: {
        backgroundColor: "#ffffff",
        borderRadius: 12,
        paddingVertical: 6,
        paddingHorizontal: 10,
        marginRight: 8,
        marginBottom: 6,
    },
    sportEventName: {
        fontWeight: "600",
        fontSize: 13,
    },
    sportEventTime: {
        fontSize: 11,
        color: "#555",
        marginTop: 2,
    },

    userEventBox: {
        width: "100%",
        borderRadius: 14,
        padding: 14,
        marginTop: 8,
        marginBottom: 2,
        borderWidth: 1,
    },
    userEventTitle: {
        fontSize: 16,
        fontWeight: "700",
        marginBottom: 4,
    },
    userEventMeta: {
        fontSize: 13,
    },
    userEventCreatedBy: {
        fontSize: 12,
        marginTop: 4,
    },
    createEventButton: {
        marginTop: 16,
        marginBottom: 8,
        alignSelf: "stretch",
        backgroundColor: "#4c6fff",
        paddingVertical: 12,
        borderRadius: 999,
        alignItems: "center",
        justifyContent: "center",
    },
    createEventButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});