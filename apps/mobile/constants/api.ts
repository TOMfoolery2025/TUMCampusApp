// apps/mobile/constants/api.ts

import { Platform } from "react-native";

// Use different host per platform (dev)
const EMULATOR_BASE_URL =
    Platform.select({
        ios: "http://localhost:3001",     // iOS simulator
        android: "http://10.0.2.2:3001",  // Android emulator
        default: "http://localhost:3001", // fallback (web/other)
    })!;

export const API_BASE_URL = EMULATOR_BASE_URL;

async function request(path: string, options: RequestInit) {
    const res = await fetch(`${API_BASE_URL}${path}`, {
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
        },
        ...options,
    });

    let data: any;
    try {
        data = await res.json();
    } catch {
        data = null;
    }

    if (!res.ok) {
        throw new Error(data?.message || data?.error || "Unknown error");
    }

    return data;
}

// POST helper
export function apiPost(path: string, body: any) {
    return request(path, {
        method: "POST",
        body: JSON.stringify(body),
    });
}

// GET helper
export function apiGet(path: string) {
    return request(path, {
        method: "GET",
    });
}

export type MensaMeal = {
    id: string;
    title: string;
    category: string;
    priceStudent: number | null;
    priceStaff: number | null;
    priceGuest: number | null;
    isVegetarian?: boolean;
    isVegan?: boolean;
};

export function getMensaMenu(date?: string): Promise<MensaMeal[]> {
    const query = date ? `?date=${encodeURIComponent(date)}` : "";
    return apiGet(`/mensa${query}`) as Promise<MensaMeal[]>;
}

export function getTodayMensaMenu(): Promise<MensaMeal[]> {
    return getMensaMenu();
}
