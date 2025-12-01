// apps/mobile/app/(tabs)/profile.tsx

import React, { useState, useEffect, useRef } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    StyleSheet,
    ScrollView,
    Image,
    Animated,
    Easing,
    StyleProp,
    TextStyle,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useTheme } from "../../hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_BASE_URL } from "../../constants/api"; // 👈 use shared base URL

// -------- TYPES --------

type DegreeLevel = "B.Sc." | "M.Sc.";

type StudyProgram =
    | "Management & Data Science"
    | "Information Engineering"
    | "Management"
    | "Management & Digital Technology"
    | "Business Informatics"
    | "Computer Science"
    | "Data Science"
    | "Artificial Intelligence"
    | "Software Engineering"
    | "Electrical Engineering"
    | "Mechanical Engineering"
    | "Civil Engineering"
    | "Industrial Engineering"
    | "Economics"
    | "Business Administration"
    | "Psychology"
    | "Mathematics"
    | "Physics"
    | "Chemistry"
    | "Biology"
    | "Medicine"
    | "Architecture"
    | "Design"
    | "Law"
    | "Other";

const STUDY_PROGRAMS: StudyProgram[] = [
    "Management & Data Science",
    "Information Engineering",
    "Management",
    "Management & Digital Technology",
    "Business Informatics",
    "Computer Science",
    "Data Science",
    "Artificial Intelligence",
    "Software Engineering",
    "Electrical Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
    "Industrial Engineering",
    "Economics",
    "Business Administration",
    "Psychology",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "Medicine",
    "Architecture",
    "Design",
    "Law",
    "Other",
];

type ActivePicker = "degree" | "dual" | "program" | null;

// -------- COMPONENT --------

export default function ProfileScreen() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    const bg = isDark ? "#1f2937" : "#cbd5ff";
    const cardBg = isDark ? "#111827" : "#ffffff";
    const titleColor = isDark ? "#e5e7eb" : "#003B8E";
    const textColor = isDark ? "#e5e7eb" : "#111827";
    const subText = isDark ? "#9ca3af" : "#4b5563";
    const borderColor = isDark ? "#374151" : "#d1d5db";
    const accent = "#003B8E";

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [bio, setBio] = useState("");
    const [profilePictureUrl, setProfilePictureUrl] = useState("");

    const [degreeLevel, setDegreeLevel] = useState<DegreeLevel | null>(null);
    const [dualDegree, setDualDegree] = useState(false);
    const [studyPrograms, setStudyPrograms] = useState<StudyProgram[]>([]);

    const [activePicker, setActivePicker] = useState<ActivePicker>(null);
    const [loading, setLoading] = useState(false);

    // dark-mode toggle animation
    const spinValue = useRef(new Animated.Value(isDark ? 1 : 0)).current;

    useEffect(() => {
        Animated.timing(spinValue, {
            toValue: isDark ? 1 : 0,
            duration: 260,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
        }).start();
        loadProfile();
    }, [isDark, spinValue]);

    const loadProfile = async () => {
        try {
            const token = await AsyncStorage.getItem("authToken");
            if (!token) {
                console.log("No auth token, skipping profile load");
                return;
            }

            const res = await fetch(`${API_BASE_URL}/auth/profile`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: token.startsWith("Bearer")
                        ? token
                        : `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                const text = await res.text();
                console.log("Profile GET failed:", res.status, text);
                return;
            }

            const data = await res.json();
            const user = data.user || data; // controller returns { user }

            // --- basic fields synced with backend ---
            setFirstName(user.firstName ?? "");
            setLastName(user.lastName ?? "");
            setBio(user.bio ?? "");
            setProfilePictureUrl(user.profilePictureUrl ?? "");

            // --- degreeLevel, dualDegree, studyPrograms from backend ---
            if (user.degreeLevel === "B.Sc." || user.degreeLevel === "M.Sc.") {
                setDegreeLevel(user.degreeLevel as DegreeLevel);
            } else {
                setDegreeLevel(null);
            }

            if (typeof user.dualDegree === "boolean") {
                setDualDegree(user.dualDegree);
            } else {
                setDualDegree(false);
            }

            if (Array.isArray(user.studyPrograms)) {
                setStudyPrograms(user.studyPrograms as StudyProgram[]);
            } else {
                setStudyPrograms([]);
            }
        } catch (err) {
            console.error("Error loading profile:", err);
        }
    };

    const spin = spinValue.interpolate({
        inputRange: [0, 1],
        outputRange: ["0deg", "180deg"],
    });

    const inputStyle: StyleProp<TextStyle> = [
        styles.input,
        {
            backgroundColor: isDark ? "#111827" : "#ffffff",
            borderColor,
            color: textColor,
        },
    ];

    const maxPrograms = dualDegree ? 2 : 1;

    const toggleProgram = (program: StudyProgram) => {
        setStudyPrograms((list) => {
            const already = list.includes(program);
            if (already) {
                return list.filter((p) => p !== program);
            }
            if (list.length >= maxPrograms) {
                Alert.alert(
                    "Limit reached",
                    dualDegree
                        ? "For a dual degree you can choose at most 2 programs."
                        : "You can only choose one program unless you enable dual degree."
                );
                return list;
            }
            return [...list, program];
        });
    };

    const handlePickImage = async () => {
        const { status } =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== "granted") {
            Alert.alert("Permission required", "We need access to your photos.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.9,
        });

        if (!result.canceled && result.assets && result.assets.length > 0) {
            const uri = result.assets[0].uri;
            setProfilePictureUrl(uri);
        }
    };

    const handleSave = async () => {
        const body: any = {
            firstName: firstName.trim() || undefined,
            lastName: lastName.trim() || undefined,
            bio: bio.trim() || undefined,
            profilePictureUrl: profilePictureUrl.trim() || undefined,
            degreeLevel: degreeLevel || undefined,
            dualDegree,
            studyPrograms: studyPrograms.length ? studyPrograms : [],
        };

        Object.keys(body).forEach(
            (key) => body[key] === undefined && delete body[key]
        );

        if (Object.keys(body).length === 0) {
            Alert.alert("No changes", "Nothing to update.");
            return;
        }

        try {
            setLoading(true);

            const token = await AsyncStorage.getItem("authToken");
            if (!token) {
                Alert.alert("Not logged in", "Please log in again.");
                return;
            }

            const res = await fetch(`${API_BASE_URL}/auth/profile`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: token.startsWith("Bearer")
                        ? token
                        : `Bearer ${token}`,
                },
                body: JSON.stringify(body),
            });

            const text = await res.text();
            if (!res.ok) {
                console.log("Profile PATCH failed:", res.status, text);
                throw new Error(text || "Failed to update profile");
            }

            let data: any = {};
            try {
                data = JSON.parse(text);
            } catch {
                // backend may not return JSON, ignore
            }

            console.log("Profile updated:", data);
            Alert.alert("Saved", "Your profile has been updated.");

            // refresh from backend to be fully in sync
            loadProfile();
        } catch (err: any) {
            console.error("Error saving profile:", err);
            Alert.alert("Error", err.message || "Could not save changes");
        } finally {
            setLoading(false);
        }
    };

    const selectedProgramsLabel =
        studyPrograms.length === 0
            ? "Choose your study program"
            : studyPrograms.join(" · ");

    const dualLabel = dualDegree ? "Yes (dual degree)" : "No";

    // ---------- FULLSCREEN PICKER CONTENT ----------

    let pickerTitle = "";
    let pickerSubtitle = "";
    let pickerOptions: { key: string; label: string; onPress: () => void }[] =
        [];

    if (activePicker === "degree") {
        pickerTitle = "Select degree level";
        pickerOptions = (["B.Sc.", "M.Sc."] as DegreeLevel[]).map((d) => ({
            key: d,
            label: d,
            onPress: () => {
                setDegreeLevel(d);
                setActivePicker(null);
            },
        }));
    } else if (activePicker === "dual") {
        pickerTitle = "Dual degree";
        pickerSubtitle = "Are you enrolled in a dual degree programme?";
        pickerOptions = [
            {
                key: "no",
                label: "No",
                onPress: () => {
                    setDualDegree(false);
                    if (studyPrograms.length > 1) {
                        setStudyPrograms((prev) => prev.slice(0, 1));
                    }
                    setActivePicker(null);
                },
            },
            {
                key: "yes",
                label: "Yes",
                onPress: () => {
                    setDualDegree(true);
                    setActivePicker(null);
                },
            },
        ];
    } else if (activePicker === "program") {
        pickerTitle = `Study programs (max ${maxPrograms})`;
        pickerSubtitle = "Tap to select. You can reopen this list to change.";
        pickerOptions = STUDY_PROGRAMS.map((p) => ({
            key: p,
            label: p,
            onPress: () => {
                toggleProgram(p);
                setActivePicker(null);
            },
        }));
    }

    return (
        <>
            <ScrollView
                style={{ backgroundColor: bg }}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                scrollEnabled={activePicker === null}
            >
                <View style={styles.container}>
                    {/* 🌙 / ☀️ theme toggle with spin animation (SAME as map/mensa) */}
                    <TouchableOpacity
                        style={[
                            styles.themeToggle,
                            {
                                backgroundColor: isDark
                                    ? "rgba(15,23,42,0.98)"
                                    : "rgba(255,255,255,0.98)",
                                borderColor: isDark
                                    ? "#facc15"
                                    : "#0f172a",
                            },
                        ]}
                        onPress={toggleTheme}
                    >
                        <Animated.View
                            style={{ transform: [{ rotate: spin }] }}
                        >
                            <Ionicons
                                name={isDark ? "sunny" : "moon"}
                                size={24}
                                color={isDark ? "#facc15" : "#0f172a"}
                            />
                        </Animated.View>
                    </TouchableOpacity>

                    <Text
                        style={[styles.title, { color: titleColor }]}
                    >
                        Edit Profile
                    </Text>
                    <Text style={[styles.subtitle, { color: subText }]}>
                        Update your information so other students recognize you.
                    </Text>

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
                        {/* Avatar */}
                        <TouchableOpacity
                            style={[
                                styles.avatarContainer,
                                {
                                    borderColor: accent,
                                    backgroundColor: isDark
                                        ? "#1f2937"
                                        : "#e5edff",
                                },
                            ]}
                            onPress={handlePickImage}
                            activeOpacity={0.85}
                        >
                            {profilePictureUrl ? (
                                <Image
                                    source={{ uri: profilePictureUrl }}
                                    style={styles.avatarImage}
                                />
                            ) : (
                                <Text
                                    style={[
                                        styles.avatarPlaceholder,
                                        { color: subText },
                                    ]}
                                >
                                    Tap to add photo
                                </Text>
                            )}
                        </TouchableOpacity>

                        {/* Inputs */}
                        <TextInput
                            style={inputStyle}
                            placeholder="First name"
                            placeholderTextColor={
                                isDark ? "#9ca3af" : "#6b7280"
                            }
                            value={firstName}
                            onChangeText={setFirstName}
                        />

                        <TextInput
                            style={inputStyle}
                            placeholder="Last name"
                            placeholderTextColor={
                                isDark ? "#9ca3af" : "#6b7280"
                            }
                            value={lastName}
                            onChangeText={setLastName}
                        />

                        <TextInput
                            style={[inputStyle, styles.textarea]}
                            placeholder="Bio"
                            placeholderTextColor={
                                isDark ? "#9ca3af" : "#6b7280"
                            }
                            value={bio}
                            onChangeText={setBio}
                            multiline
                        />

                        {/* Degree level "dropdown" */}
                        <Text style={[styles.label, { color: textColor }]}>
                            Degree level
                        </Text>
                        <TouchableOpacity
                            style={[
                                styles.dropdownHeader,
                                {
                                    backgroundColor: isDark
                                        ? "#111827"
                                        : "#ffffff",
                                    borderColor,
                                },
                            ]}
                            onPress={() => setActivePicker("degree")}
                            activeOpacity={0.8}
                        >
                            <Text
                                style={[
                                    styles.dropdownText,
                                    {
                                        color: degreeLevel
                                            ? textColor
                                            : subText,
                                    },
                                ]}
                            >
                                {degreeLevel ?? "Select degree level"}
                            </Text>
                            <Ionicons
                                name="chevron-down"
                                size={18}
                                color={subText}
                            />
                        </TouchableOpacity>

                        {/* Dual degree */}
                        <Text style={[styles.label, { color: textColor }]}>
                            Dual degree
                        </Text>
                        <TouchableOpacity
                            style={[
                                styles.dropdownHeader,
                                {
                                    backgroundColor: isDark
                                        ? "#111827"
                                        : "#ffffff",
                                    borderColor,
                                },
                            ]}
                            onPress={() => setActivePicker("dual")}
                            activeOpacity={0.8}
                        >
                            <Text
                                style={[
                                    styles.dropdownText,
                                    {
                                        color: dualLabel
                                            ? textColor
                                            : subText,
                                    },
                                ]}
                            >
                                {dualLabel}
                            </Text>
                            <Ionicons
                                name="chevron-down"
                                size={18}
                                color={subText}
                            />
                        </TouchableOpacity>

                        {/* Study programs */}
                        <View style={styles.studyHeaderRow}>
                            <Text
                                style={[
                                    styles.label,
                                    { color: textColor, marginTop: 0 },
                                ]}
                            >
                                Study Programs{" "}
                                <Text style={{ color: subText }}>
                                    (max {maxPrograms})
                                </Text>
                            </Text>
                        </View>

                        <TouchableOpacity
                            style={[
                                styles.dropdownHeader,
                                {
                                    backgroundColor: isDark
                                        ? "#111827"
                                        : "#ffffff",
                                    borderColor,
                                    marginTop: 2,
                                },
                            ]}
                            onPress={() => setActivePicker("program")}
                            activeOpacity={0.8}
                        >
                            <Text
                                style={[
                                    styles.dropdownText,
                                    {
                                        color:
                                            studyPrograms.length === 0
                                                ? subText
                                                : textColor,
                                    },
                                ]}
                                numberOfLines={2}
                            >
                                {selectedProgramsLabel}
                            </Text>
                            <Ionicons
                                name="chevron-down"
                                size={18}
                                color={subText}
                            />
                        </TouchableOpacity>

                        {/* Save button */}
                        <TouchableOpacity
                            style={[
                                styles.button,
                                {
                                    backgroundColor: isDark
                                        ? "#111827"
                                        : "#ffffff",
                                    opacity: loading ? 0.6 : 1,
                                },
                            ]}
                            onPress={handleSave}
                            disabled={loading}
                            activeOpacity={0.85}
                        >
                            <Text
                                style={[
                                    styles.buttonText,
                                    { color: accent },
                                ]}
                            >
                                {loading ? "Saving..." : "Save changes"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            {/* -------- FULLSCREEN PICKER OVERLAY -------- */}
            {activePicker && (
                <View style={styles.pickerOverlay}>
                    <View
                        style={[
                            styles.pickerCard,
                            {
                                backgroundColor: isDark
                                    ? "#020617"
                                    : "#ffffff",
                            },
                        ]}
                    >
                        <View style={styles.pickerHeaderRow}>
                            <Text
                                style={[
                                    styles.pickerTitle,
                                    { color: textColor },
                                ]}
                            >
                                {pickerTitle}
                            </Text>
                            <TouchableOpacity
                                onPress={() => setActivePicker(null)}
                            >
                                <Ionicons
                                    name="close"
                                    size={22}
                                    color={subText}
                                />
                            </TouchableOpacity>
                        </View>
                        {pickerSubtitle ? (
                            <Text
                                style={[
                                    styles.pickerSubtitle,
                                    { color: subText },
                                ]}
                            >
                                {pickerSubtitle}
                            </Text>
                        ) : null}

                        <ScrollView
                            style={styles.pickerScroll}
                            showsVerticalScrollIndicator={true}
                        >
                            {pickerOptions.map((opt) => {
                                const isSelected =
                                    activePicker === "degree"
                                        ? degreeLevel === opt.label
                                        : activePicker === "dual"
                                            ? (opt.label.startsWith("Yes") &&
                                                dualDegree) ||
                                            (opt.label === "No" &&
                                                !dualDegree)
                                            : studyPrograms.includes(
                                                opt.label as StudyProgram
                                            );

                                return (
                                    <TouchableOpacity
                                        key={opt.key}
                                        style={[
                                            styles.pickerOption,
                                            {
                                                borderColor: isSelected
                                                    ? accent
                                                    : borderColor,
                                                backgroundColor: isSelected
                                                    ? accent
                                                    : isDark
                                                        ? "#020617"
                                                        : "#f9fafb",
                                            },
                                        ]}
                                        onPress={opt.onPress}
                                        activeOpacity={0.9}
                                    >
                                        <Text
                                            style={{
                                                color: isSelected
                                                    ? "#ffffff"
                                                    : textColor,
                                                fontWeight: "600",
                                            }}
                                        >
                                            {opt.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </View>
                </View>
            )}
        </>
    );
}

// -------- STYLES --------

const styles = StyleSheet.create({
    scrollContent: {
        paddingBottom: 32,
    },
    container: {
        paddingTop: 70,
        paddingHorizontal: 18,
        alignItems: "center",
    },
    // SAME toggle style as map + mensa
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
        textAlign: "center",
    },
    subtitle: {
        fontSize: 14,
        marginTop: 6,
        marginBottom: 12,
        textAlign: "center",
    },
    card: {
        width: "100%",
        borderRadius: 20,
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 10,
        elevation: 4,
    },
    avatarContainer: {
        alignSelf: "center",
        width: 86,
        height: 86,
        borderRadius: 43,
        borderWidth: 2,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12,
        overflow: "hidden",
    },
    avatarImage: {
        width: "100%",
        height: "100%",
    },
    avatarPlaceholder: {
        fontSize: 13,
        fontWeight: "600",
        textAlign: "center",
    },
    input: {
        width: "100%",
        borderWidth: 1,
        borderRadius: 16,
        paddingHorizontal: 14,
        paddingVertical: 9,
        fontSize: 15,
        marginBottom: 9,
    },
    textarea: {
        minHeight: 76,
        textAlignVertical: "top",
    },
    label: {
        alignSelf: "flex-start",
        fontSize: 14,
        fontWeight: "600",
        marginTop: 10,
        marginBottom: 6,
    },
    dropdownHeader: {
        width: "100%",
        borderRadius: 16,
        borderWidth: 1,
        paddingHorizontal: 14,
        paddingVertical: 11,
        marginTop: 4,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    dropdownText: {
        flex: 1,
        marginRight: 8,
        fontSize: 15,
    },
    studyHeaderRow: {
        width: "100%",
        marginTop: 4,
    },
    button: {
        marginTop: 12,
        paddingVertical: 11,
        borderRadius: 999,
        width: "100%",
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.18,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 6,
        elevation: 4,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: "600",
    },

    // -------- FULLSCREEN PICKER --------
    pickerOverlay: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },
    pickerCard: {
        width: "90%",
        maxHeight: "80%",
        borderRadius: 20,
        paddingHorizontal: 18,
        paddingVertical: 16,
    },
    pickerHeaderRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 6,
    },
    pickerTitle: {
        fontSize: 18,
        fontWeight: "700",
    },
    pickerSubtitle: {
        fontSize: 13,
        marginBottom: 10,
    },
    pickerScroll: {
        marginTop: 4,
    },
    pickerOption: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 8,
    },
});
