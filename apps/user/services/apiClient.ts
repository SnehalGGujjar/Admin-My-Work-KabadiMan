import { authStorage } from './authStorage';
import { router } from 'expo-router';

// Make sure EXPO_PUBLIC_API_URL is properly provided via .env
const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.29.120:8000';

async function refreshAccessToken(): Promise<string | null> {
    try {
        const refreshToken = await authStorage.getRefreshToken();
        if (!refreshToken) return null;

        const response = await fetch(`${BASE_URL}/api/token/refresh/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ refresh: refreshToken }),
        });

        if (response.ok) {
            const data = await response.json();
            const newAccessToken = data.access;
            // Optionally, the backend might return a new refresh token as well.
            const newRefreshToken = data.refresh || refreshToken;
            await authStorage.setTokens(newAccessToken, newRefreshToken);
            return newAccessToken;
        }
        return null;
    } catch (error) {
        console.error('Error refreshing token:', error);
        return null;
    }
}

export const apiClient = async (endpoint: string, options: RequestInit = {}) => {
    let accessToken = await authStorage.getAccessToken();

    const headers = new Headers(options.headers || {});
    if (accessToken) {
        headers.set('Authorization', `Bearer ${accessToken}`);
    }
    
    // Default to json if not provided, unless it's FormData
    if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
        headers.set('Content-Type', 'application/json');
    }

    const config: RequestInit = {
        ...options,
        headers,
    };

    let response = await fetch(`${BASE_URL}${endpoint}`, config);

    // If 401 Unauthorized, try to refresh token
    if (response.status === 401) {
        accessToken = await refreshAccessToken();
        
        if (accessToken) {
            // Retry the original request with the new access token
            headers.set('Authorization', `Bearer ${accessToken}`);
            response = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
        } else {
            // Refresh failed, clear tokens and redirect to login
            await authStorage.clearTokens();
            // Assuming '/(auth)/login' or '/login' is the entry for unauthenticated users.
            router.replace('/'); 
            throw new Error('Session expired. Please log in again.');
        }
    }

    // Safely parse JSON unless status is no content
    if (response.status === 204) {
        return null;
    }
    
    const text = await response.text();
    try {
        return text ? JSON.parse(text) : null;
    } catch (error) {
        console.error("Invalid JSON response:", text);
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        return text;
    }
};
