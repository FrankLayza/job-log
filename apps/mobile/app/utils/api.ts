import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Android emulators connect via 10.0.2.2, iOS emulators/web use localhost
const DEV_HOST = Platform.OS === "android" ? "10.0.2.2" : "localhost";
const API_URL = `http://${DEV_HOST}:3001`;

export const getStorageItem = async (key: string): Promise<string | null> => {
  if (Platform.OS === "web") {
    return localStorage.getItem(key);
  }
  // Native Mobile persistent cross-platform handling
  if (key === "token") {
    return await SecureStore.getItemAsync(key);
  }
  return await AsyncStorage.getItem(key);
};

export const setStorageItem = async (
  key: string,
  value: string,
): Promise<void> => {
  if (Platform.OS === "web") {
    localStorage.setItem(key, value);
    return;
  }
  // Securely encrypt access tokens on iOS/Android keychain
  if (key === "token") {
    await SecureStore.setItemAsync(key, value);
  } else {
    await AsyncStorage.setItem(key, value);
  }
};

export const removeStorageItem = async (key: string): Promise<void> => {
  if (Platform.OS === "web") {
    localStorage.removeItem(key);
    return;
  }
  if (key === "token") {
    await SecureStore.deleteItemAsync(key);
  } else {
    await AsyncStorage.removeItem(key);
  }
};

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const token = Platform.OS !== "web" ? await getStorageItem("token") : null;
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((options.headers as Record<string, string>) || {}),
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
      credentials: Platform.OS === "web" ? "include" : "same-origin",
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      // FIXED: prioritizes errData.message to match your Express controller format
      throw new Error(
        errData.message || errData.error || `API Error: ${response.status}`,
      );
    }

    return await response.json();
  } catch (error: any) {
    console.error(`apiFetch failed for ${endpoint}:`, error);
    throw error;
  }
};
