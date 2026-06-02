import { Platform } from "react-native";

// If testing in an emulator or device, localhost might not work.
// But for Expo Web (which is currently running), localhost is perfect.
const API_URL = "http://localhost:3000";

let tokenInMemory = "";
let userInMemory: any = null;

export const getStorageItem = async (key: string): Promise<string | null> => {
  if (Platform.OS === "web") {
    try {
      return localStorage.getItem(key);
    } catch {
      return key === "token" ? tokenInMemory : JSON.stringify(userInMemory);
    }
  }
  return key === "token" ? tokenInMemory : JSON.stringify(userInMemory);
};

export const setStorageItem = async (key: string, value: string): Promise<void> => {
  if (Platform.OS === "web") {
    try {
      localStorage.setItem(key, value);
      return;
    } catch {}
  }
  if (key === "token") {
    tokenInMemory = value;
  } else if (key === "user") {
    try {
      userInMemory = JSON.parse(value);
    } catch {
      userInMemory = value;
    }
  }
};

export const removeStorageItem = async (key: string): Promise<void> => {
  if (Platform.OS === "web") {
    try {
      localStorage.removeItem(key);
      return;
    } catch {}
  }
  if (key === "token") {
    tokenInMemory = "";
  } else if (key === "user") {
    userInMemory = null;
  }
};

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const token = await getStorageItem("token");
  
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || errData.message || `API Error: ${response.status}`);
    }

    return response.json();
  } catch (error: any) {
    console.error(`apiFetch failed for ${endpoint}:`, error);
    throw error;
  }
};
