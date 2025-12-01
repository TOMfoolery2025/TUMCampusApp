// app/_layout.tsx
import { Stack } from "expo-router";
import { ThemeProvider } from "../hooks/useTheme";  // 👈 import provider

export default function RootLayout() {
    return (
        <ThemeProvider>
            <Stack screenOptions={{ headerShown: false }}>
                {/* Auth flow (no tabs) */}
                <Stack.Screen name="index" />      {/* landing / welcome */}
                <Stack.Screen name="login" />
                <Stack.Screen name="signup" />

                {/* Logged-in app with tabs */}
                <Stack.Screen
                    name="(tabs)"
                    options={{ headerShown: false }}
                />
            </Stack>
        </ThemeProvider>
    );
}
