import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "../../../hooks/useTheme";

export default function CreateEventScreen() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const bg = isDark ? "#111827" : "#cbd5ff";
    const cardBg = isDark ? "#020617" : "#ffffff";
    const titleColor = isDark ? "#f9fafb" : "#111827";
    const labelColor = isDark ? "#9ca3af" : "#4b5563";
    const borderColor = isDark ? "#1f2937" : "#e5e7eb";

    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [location, setLocation] = useState("");
    const [capacity, setCapacity] = useState("");
    const [description, setDescription] = useState("");

    const handleCreate = () => {
        if (!title || !date || !time || !location) {
            Alert.alert("Missing fields", "Please fill in title, date, time, and location.");
            return;
        }

        // For now just show a confirmation.
        // Later you can send this to your backend and update eventsData.
        Alert.alert("Event created 🎉", "This is a local demo – wire it to the backend later.", [
            {
                text: "OK",
                onPress: () => router.back(),
            },
        ]);
    };

    return (
        <SafeAreaView style={[styles.safeArea, { backgroundColor: bg }]}>
            <View style={[styles.container, { backgroundColor: bg }]}>
                {/* HEADER */}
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

                    <Text style={[styles.headerTitle, { color: titleColor }]}>
                        Create event
                    </Text>

                    {/* spacer to balance layout */}
                    <View style={{ width: 34 }} />
                </View>

                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={styles.contentContainer}
                    showsVerticalScrollIndicator={false}
                >
                    <View
                        style={[
                            styles.card,
                            { backgroundColor: cardBg, borderColor: borderColor },
                        ]}
                    >
                        {/* Title */}
                        <Text style={[styles.label, { color: labelColor }]}>Title</Text>
                        <TextInput
                            style={[
                                styles.input,
                                { borderColor, color: titleColor },
                            ]}
                            placeholder="e.g. Game Night"
                            placeholderTextColor={labelColor}
                            value={title}
                            onChangeText={setTitle}
                        />

                        {/* Date */}
                        <Text style={[styles.label, { color: labelColor }]}>Date</Text>
                        <TextInput
                            style={[
                                styles.input,
                                { borderColor, color: titleColor },
                            ]}
                            placeholder="YYYY-MM-DD"
                            placeholderTextColor={labelColor}
                            value={date}
                            onChangeText={setDate}
                        />

                        {/* Time */}
                        <Text style={[styles.label, { color: labelColor }]}>Time</Text>
                        <TextInput
                            style={[
                                styles.input,
                                { borderColor, color: titleColor },
                            ]}
                            placeholder="HH:MM"
                            placeholderTextColor={labelColor}
                            value={time}
                            onChangeText={setTime}
                        />

                        {/* Location */}
                        <Text style={[styles.label, { color: labelColor }]}>Location</Text>
                        <TextInput
                            style={[
                                styles.input,
                                { borderColor, color: titleColor },
                            ]}
                            placeholder="e.g. Campus Aula"
                            placeholderTextColor={labelColor}
                            value={location}
                            onChangeText={setLocation}
                        />

                        {/* Capacity (optional) */}
                        <Text style={[styles.label, { color: labelColor }]}>
                            Capacity (optional)
                        </Text>
                        <TextInput
                            style={[
                                styles.input,
                                { borderColor, color: titleColor },
                            ]}
                            placeholder="e.g. 40"
                            placeholderTextColor={labelColor}
                            keyboardType="numeric"
                            value={capacity}
                            onChangeText={setCapacity}
                        />

                        {/* Description */}
                        <Text style={[styles.label, { color: labelColor }]}>Description</Text>
                        <TextInput
                            style={[
                                styles.input,
                                styles.descriptionInput,
                                { borderColor, color: titleColor },
                            ]}
                            multiline
                            placeholder="Describe your event..."
                            placeholderTextColor={labelColor}
                            value={description}
                            onChangeText={setDescription}
                        />
                    </View>

                    {/* SUBMIT BUTTON */}
                    <TouchableOpacity
                        style={styles.createButton}
                        onPress={handleCreate}
                        activeOpacity={0.9}
                    >
                        <Text style={styles.createButtonText}>Publish event</Text>
                    </TouchableOpacity>

                    <View style={{ height: 40 }} />
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    container: { flex: 1 },
    headerRow: {
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 4,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    backCircle: {
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: "center",
        justifyContent: "center",
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: "700",
    },
    scroll: { flex: 1 },
    contentContainer: {
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 16,
    },
    card: {
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        marginTop: 8,
        marginBottom: 4,
    },
    input: {
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 8,
        fontSize: 14,
    },
    descriptionInput: {
        minHeight: 80,
        textAlignVertical: "top",
    },
    createButton: {
        marginTop: 18,
        backgroundColor: "#4c6fff",
        paddingVertical: 14,
        borderRadius: 999,
        alignItems: "center",
    },
    createButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600",
    },
});
