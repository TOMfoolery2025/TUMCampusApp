import React, { useMemo, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { eventsData, EventDetails } from "../../data/eventsData";
import { useTheme } from "../../../hooks/useTheme";

type ChatMessage = {
    id: number;
    author: string;
    text: string;
    color: string;
};

type ChatTopic = {
    id: string;
    title: string;
    description: string;
    messages: ChatMessage[];
};

export default function EventDetailsScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const { theme } = useTheme();
    const isDark = theme === "dark";

    const bg = isDark ? "#111827" : "#ffffff";
    const titleColor = isDark ? "#f9fafb" : "#111827";
    const labelColor = isDark ? "#9ca3af" : "#6b7280";
    const cardBg = isDark ? "#020617" : "#f9fafb";
    const borderColor = isDark ? "#1f2937" : "#e5e7eb";

    const event: EventDetails | undefined = useMemo(
        () => eventsData.find((e: EventDetails) => e.id === id),
        [id]
    );

    const baseGoing = event?.initialGoing ?? 0;
    const [isGoing, setIsGoing] = useState(false);

    // --------- FORUM-STYLE TOPICS ---------
    const [topics, setTopics] = useState<ChatTopic[]>([
        {
            id: "general",
            title: "General chat",
            description: "Ask anything about the event or say hi 👋",
            messages: [
                {
                    id: 1,
                    author: "Anna",
                    text: "Looking forward to this event! 🎉",
                    color: "#60a5fa",
                },
                {
                    id: 2,
                    author: "Lukas",
                    text: "Anyone up for a slow pace? 🙂",
                    color: "#f97316",
                },
            ],
        },
        {
            id: "transport",
            title: "Transport / Carpool",
            description: "Find people to share a ride or walk together.",
            messages: [
                {
                    id: 3,
                    author: "Mia",
                    text: "Leaving from Heilbronn Hbf at 9:30, 2 seats free in my car.",
                    color: "#22c55e",
                },
            ],
        },
        {
            id: "gear",
            title: "What to bring?",
            description: "Discuss clothes, snacks, equipment…",
            messages: [
                {
                    id: 4,
                    author: "Tom",
                    text: "Is it okay to run in normal sneakers or do I need running shoes?",
                    color: "#eab308",
                },
            ],
        },
    ]);

    const [activeTopicId, setActiveTopicId] = useState<string>("general");
    const [newMessage, setNewMessage] = useState("");

    const activeTopic =
        topics.find((t) => t.id === activeTopicId) ?? topics[0];

    if (!event) {
        return (
            <SafeAreaView style={[styles.safeArea, { backgroundColor: bg }]}>
                <View style={styles.centered}>
                    <Text style={{ color: titleColor }}>Event not found.</Text>
                </View>
            </SafeAreaView>
        );
    }

    const displayedGoing = baseGoing + (isGoing ? 1 : 0);
    const isFull = displayedGoing >= event.capacity;
    const goingLabel = `${String(displayedGoing).padStart(2, "0")}/${event.capacity}`;

    const handleGoingPress = () => {
        if (!isGoing && isFull) return;
        setIsGoing((prev) => !prev);
    };

    const handleAddMessage = () => {
        const text = newMessage.trim();
        if (!text || !activeTopic) return;

        const msg: ChatMessage = {
            id: Date.now(),
            author: "You",
            text,
            color: "#4c6fff",
        };

        setTopics((prev) =>
            prev.map((t) =>
                t.id === activeTopic.id
                    ? { ...t, messages: [...t.messages, msg] }
                    : t
            )
        );
        setNewMessage("");
    };

    return (
        <SafeAreaView style={[styles.safeArea, { backgroundColor: bg }]}>
            <View style={[styles.container, { backgroundColor: bg }]}>
                {/* HEADER WITH JUST ARROW */}
                <View style={styles.headerRow}>
                    <TouchableOpacity
                        onPress={() => router.back()}
                        activeOpacity={0.7}
                        style={[
                            styles.backCircle,
                            { backgroundColor: isDark ? "#020617" : "#f3f4f6" },
                        ]}
                    >
                        <Ionicons
                            name="chevron-back"
                            size={20}
                            color={isDark ? "#e5e7eb" : "#111827"}
                        />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={styles.contentContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {/* TITLE */}
                    <Text style={[styles.title, { color: titleColor }]}>
                        {event.title}
                    </Text>

                    {/* INFO CARD */}
                    <View
                        style={[
                            styles.infoCard,
                            { backgroundColor: cardBg, borderColor },
                        ]}
                    >
                        <View style={styles.infoRow}>
                            <Text style={[styles.infoLabel, { color: labelColor }]}>
                                Date
                            </Text>
                            <Text style={[styles.infoValue, { color: titleColor }]}>
                                {event.date}
                            </Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={[styles.infoLabel, { color: labelColor }]}>
                                Time
                            </Text>
                            <Text style={[styles.infoValue, { color: titleColor }]}>
                                {event.time}
                            </Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={[styles.infoLabel, { color: labelColor }]}>
                                Location
                            </Text>
                            <Text style={[styles.infoValue, { color: titleColor }]}>
                                {event.location}
                            </Text>
                        </View>
                    </View>

                    {/* DESCRIPTION */}
                    <Text style={[styles.sectionLabel, { color: titleColor }]}>
                        Description
                    </Text>
                    <View
                        style={[
                            styles.descriptionBox,
                            { backgroundColor: cardBg, borderColor },
                        ]}
                    >
                        <Text style={[styles.description, { color: labelColor }]}>
                            {event.description}
                        </Text>
                    </View>

                    {/* ATTENDEES + BUTTON */}
                    <View
                        style={[
                            styles.attendeesCard,
                            { backgroundColor: cardBg, borderColor },
                        ]}
                    >
                        <View style={styles.goingRow}>
                            <Text style={[styles.goingLabel, { color: titleColor }]}>
                                Attendees
                            </Text>
                            <Text style={[styles.goingCount, { color: titleColor }]}>
                                {goingLabel}
                            </Text>
                        </View>

                        <TouchableOpacity
                            style={[
                                styles.goingButton,
                                isFull && !isGoing && styles.goingButtonDisabled,
                            ]}
                            onPress={handleGoingPress}
                            activeOpacity={0.85}
                        >
                            <Text style={styles.goingButtonText}>
                                {isFull && !isGoing
                                    ? "Event is full"
                                    : isGoing
                                        ? "I am not going"
                                        : "I am going"}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* FORUM-STYLE CHAT: ONLY IF GOING */}
                    {isGoing && (
                        <View
                            style={[
                                styles.threadBox,
                                { backgroundColor: cardBg, borderColor },
                            ]}
                        >
                            <Text style={[styles.threadTitle, { color: titleColor }]}>
                                Event chat
                            </Text>

                            {/* TOPIC LIST */}
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                style={styles.topicList}
                            >
                                {topics.map((topic) => {
                                    const isActive = topic.id === activeTopicId;
                                    return (
                                        <TouchableOpacity
                                            key={topic.id}
                                            style={[
                                                styles.topicChip,
                                                isActive && styles.topicChipActive,
                                            ]}
                                            onPress={() => setActiveTopicId(topic.id)}
                                        >
                                            <Text
                                                style={[
                                                    styles.topicChipTitle,
                                                    {
                                                        color: isActive ? "#ffffff" : labelColor,
                                                    },
                                                ]}
                                            >
                                                {topic.title}
                                            </Text>
                                            <Text
                                                style={[
                                                    styles.topicChipCount,
                                                    {
                                                        color: isActive ? "#e5e7eb" : labelColor,
                                                    },
                                                ]}
                                            >
                                                {topic.messages.length} posts
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </ScrollView>

                            {/* ACTIVE TOPIC DESCRIPTION */}
                            <Text
                                style={[
                                    styles.topicDescription,
                                    { color: labelColor },
                                ]}
                            >
                                {activeTopic.description}
                            </Text>

                            {/* MESSAGES */}
                            <View style={styles.threadMessages}>
                                {activeTopic.messages.map((msg) => (
                                    <View key={msg.id} style={styles.messageRow}>
                                        <View
                                            style={[
                                                styles.avatar,
                                                { backgroundColor: msg.color },
                                            ]}
                                        >
                                            <Text style={styles.avatarText}>
                                                {msg.author.charAt(0).toUpperCase()}
                                            </Text>
                                        </View>

                                        <View style={styles.messageBubble}>
                                            <Text
                                                style={[
                                                    styles.messageAuthor,
                                                    { color: labelColor },
                                                ]}
                                            >
                                                {msg.author}
                                            </Text>
                                            <Text
                                                style={[
                                                    styles.messageText,
                                                    { color: titleColor },
                                                ]}
                                            >
                                                {msg.text}
                                            </Text>
                                        </View>
                                    </View>
                                ))}
                            </View>

                            {/* INPUT ROW */}
                            <View style={styles.threadInputRow}>
                                <TextInput
                                    style={[
                                        styles.threadInput,
                                        { borderColor, color: titleColor },
                                    ]}
                                    placeholder={`Post in "${activeTopic.title}"...`}
                                    placeholderTextColor={labelColor}
                                    value={newMessage}
                                    onChangeText={setNewMessage}
                                />
                                <TouchableOpacity
                                    style={styles.sendButton}
                                    onPress={handleAddMessage}
                                >
                                    <Ionicons name="send" size={18} color="#ffffff" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}

                    <View style={{ height: 40 }} />
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    centered: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    container: { flex: 1 },
    headerRow: {
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 4,
    },
    backCircle: {
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: "center",
        justifyContent: "center",
    },
    scroll: { flex: 1 },
    contentContainer: {
        paddingHorizontal: 16,
        paddingTop: 4,
        paddingBottom: 16,
    },
    title: {
        fontSize: 30,
        fontWeight: "800",
        marginBottom: 18,
    },
    infoCard: {
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderWidth: 1,
        marginBottom: 24,
    },
    infoRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    infoLabel: {
        fontSize: 15,
        fontWeight: "600",
    },
    infoValue: {
        fontSize: 15,
        fontWeight: "500",
    },
    sectionLabel: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 8,
    },
    descriptionBox: {
        borderRadius: 16,
        padding: 14,
        borderWidth: 1,
        marginBottom: 24,
    },
    description: {
        fontSize: 15,
        lineHeight: 22,
    },
    attendeesCard: {
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderWidth: 1,
        marginBottom: 22,
    },
    goingRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
    },
    goingLabel: {
        fontSize: 18,
        fontWeight: "700",
    },
    goingCount: {
        fontSize: 18,
        fontWeight: "800",
    },
    goingButton: {
        marginTop: 6,
        backgroundColor: "#4c6fff",
        paddingVertical: 14,
        borderRadius: 999,
        alignItems: "center",
    },
    goingButtonDisabled: {
        backgroundColor: "#9aa4ff",
    },
    goingButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
    },

    // forum chat
    threadBox: {
        borderRadius: 16,
        padding: 14,
        borderWidth: 1,
        marginBottom: 8,
    },
    threadTitle: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 10,
    },
    topicList: {
        marginBottom: 8,
    },
    topicChip: {
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: "#4b5563",
        marginRight: 6,
    },
    topicChipActive: {
        backgroundColor: "#4c6fff",
        borderColor: "#4c6fff",
    },
    topicChipTitle: {
        fontSize: 13,
        fontWeight: "600",
    },
    topicChipCount: {
        fontSize: 11,
    },
    topicDescription: {
        fontSize: 13,
        marginBottom: 8,
    },
    threadMessages: {
        marginBottom: 10,
    },
    messageRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 8,
    },
    avatar: {
        width: 30,
        height: 30,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 8,
    },
    avatarText: {
        color: "#ffffff",
        fontWeight: "700",
        fontSize: 14,
    },
    messageBubble: {
        flex: 1,
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 12,
        backgroundColor: "rgba(148,163,184,0.25)",
    },
    messageAuthor: {
        fontSize: 11,
        fontWeight: "600",
        marginBottom: 2,
    },
    messageText: {
        fontSize: 14,
    },
    threadInputRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 4,
    },
    threadInput: {
        flex: 1,
        borderWidth: 1,
        borderRadius: 999,
        paddingHorizontal: 14,
        paddingVertical: 8,
        fontSize: 14,
        marginRight: 8,
    },
    sendButton: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: "#4c6fff",
        alignItems: "center",
        justifyContent: "center",
    },
});