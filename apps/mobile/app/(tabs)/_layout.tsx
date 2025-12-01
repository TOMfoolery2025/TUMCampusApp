
import { BlurView } from "expo-blur";
import { useTheme } from "../../hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import {Tabs} from 'expo-router';
import React from 'react';

import {HapticTab} from '@/components/haptic-tab';
import {IconSymbol} from '@/components/ui/icon-symbol';
import {Colors} from '@/constants/theme';
import {useColorScheme} from '@/hooks/use-color-scheme';

export default function TabsLayout() {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const colorScheme = useColorScheme();
    const borderColor = isDark ? "#374151" : "#d1d5db";

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
       <Tabs.Screen
                name="faq"
                options={{
                    title: 'FAQ',
                    tabBarIcon: ({ color }) => (
                        <IconSymbol size={28} name="questionmark.circle.fill" color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="mensa"
                options={{
                    title: "Mensa",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? "restaurant" : "restaurant-outline"}
                            size={26}
                            color={color}
                        />
                    ),
                }}
            /><Tabs.Screen
                name="map"
                options={{
                    title: 'Map',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="map-sharp" size={size ?? 28} color={color} />
                    ),
                }}
            />



            <Tabs.Screen
                name="contacts"
                options={{
                    title: 'Contacts',
                    tabBarIcon: ({ color }) => (
                        <IconSymbol size={28} name="person.2.circle.fill" color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="Events"
                options={{
                    title: "Events",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="calendar-outline" size={size} color={color} />
                    ),
                }}
            />


            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? "person" : "person-outline"}
                            size={26}
                            color={color}
                        />
                    ),
                }}
            />

    </Tabs>
  );
}
