// 🔹 add this import at the very top
import { Platform } from 'react-native';

const DEFAULT_API_URL: string =
    Platform.select({
        ios: 'http://localhost:3001',     // iOS simulator
        android: 'http://10.0.2.2:3001',  // Android emulator
        default: 'http://localhost:3001', // web / other
    })!;

// use env var if present, otherwise fall back to platform-specific URL
const API_URL = process.env.REACT_APP_API_URL || DEFAULT_API_URL;

export type StudyProgram =
    | 'B.Sc. Management & Data Science'
    | 'B.Sc. Information Engineering'
    | 'M.Sc. Management'
    | 'M.Sc. Information Engineering'
    | 'M.Sc. Management & Digital Technology';

export type User = {
    id: string;
    campusId: string;
    firstName: string;
    lastName: string;
    fullName: string;
    bio: string;
    profilePictureUrl: string | null;
    studyPrograms: StudyProgram[];
};

function getToken() {
    return localStorage.getItem('token');
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const token = getToken();

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(options.headers as Record<string, string> | undefined),
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers,
    });

    if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || res.statusText);
    }

    return res.json() as Promise<T>;
}

// 🔹 Get current user (basic profile)
export async function getProfileApi(): Promise<{ user: User }> {
    return request<{ user: User }>('/auth/profile', { method: 'GET' });
}

// 🔹 Update basic profile fields
export async function updateProfileApi(data: {
    firstName?: string;
    lastName?: string;
    bio?: string;
    profilePictureUrl?: string;
    studyPrograms?: StudyProgram[];
}): Promise<{ message: string; user: User }> {
    return request<{ message: string; user: User }>('/auth/profile', {
        method: 'PATCH',
        body: JSON.stringify(data),
    });
}
