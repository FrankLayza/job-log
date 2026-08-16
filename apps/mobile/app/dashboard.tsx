import { useEffect, useState } from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import { Text } from "react-native-paper";
import { useRouter } from "expo-router";
import { HugeiconsIcon } from "@hugeicons/react-native";
import {
  Home01Icon,
  Briefcase01Icon,
  Add01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import {
  useFonts,
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_700Bold,
} from "@expo-google-fonts/space-grotesk";
import * as SplashScreen from "expo-splash-screen";

import { apiFetch, getStorageItem, removeStorageItem } from "./utils/api";
import HomeDashboard from "./components/HomeDashboard";
import ApplicationList from "./components/ApplicationList";
import AddJob from "./components/AddJob";
import UserProfile from "./components/UserProfile";

type TabType = "home" | "jobs" | "add" | "profile";

interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: string;
  location: string | null;
  salary: string | null;
  url: string | null;
  notes: string | null;
  appliedAt: string;
  createdAt: string;
  updatedAt: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [jobs, setJobs] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [fontsLoaded] = useFonts({
    SpaceGrotesk_400Regular,
    SpaceGrotesk_500Medium,
    SpaceGrotesk_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  // Load User Info
  const loadUserData = async () => {
    try {
      const userStr = await getStorageItem("user");
      if (userStr) {
        setUser(JSON.parse(userStr));
      } else {
        router.replace("/(auth)/login");
      }
    } catch (e) {
      console.error("Error retrieving user info", e);
    }
  };

  const handleRedirect = async () => {
    router.push("/profile")
  }
  // Fetch Job Applications
  const fetchJobs = async () => {
    try {
      const data = await apiFetch("/jobs");
      setJobs(data || []);
    } catch (err: any) {
      console.error("Error fetching jobs:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadUserData();
    fetchJobs();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchJobs();
  };

  const handleLogout = async () => {
    try {
      await removeStorageItem("token");
      await removeStorageItem("user");
      router.replace("/(auth)/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <View style={styles.mainContent}>
        {/* --- Home / Dashboard Tab --- */}
        {activeTab === "home" && (
          <HomeDashboard
            user={user}
            jobs={jobs}
            loading={loading}
            onNavigateToAdd={() => setActiveTab("add")}
            onNavigateToJobs={() => setActiveTab("jobs")}
            onNavigateToProfile={() => setActiveTab("profile")}
          />
        )}

        {/* --- Jobs Tab (Applications List) --- */}
        {activeTab === "jobs" && (
          <ApplicationList
            jobs={jobs}
            loading={loading}
            refreshing={refreshing}
            onRefresh={handleRefresh}
            onNavigateToAdd={() => setActiveTab("add")}
          />
        )}

        {/* --- Add Application Tab --- */}
        {activeTab === "add" && (
          <AddJob
            onSuccess={() => {
              fetchJobs();
              setActiveTab("jobs");
            }}
          />
        )}

        {/* --- Profile Tab --- */}
        {activeTab === "profile" && (
          <UserProfile
            user={user}
            onLogout={handleLogout}
          />
        )}
      </View>

      {/* --- Bottom Navigation --- */}
      <View style={styles.bottomNav}>
        {/* Home Tab */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab("home")}
        >
          <View style={styles.navDotContainer}>
            <View style={[styles.navDot, activeTab === "home" ? styles.navDotActive : styles.navDotInactive]} />
          </View>
          <HugeiconsIcon
            icon={Home01Icon}
            size={22}
            color={activeTab === "home" ? "#1D9E75" : "#9CA3AF"}
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === "home" ? styles.navLabelActive : styles.navLabelInactive,
            ]}
          >
            Home
          </Text>
        </TouchableOpacity>

        {/* Jobs Tab */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab("jobs")}
        >
          <View style={styles.navDotContainer}>
            <View style={[styles.navDot, activeTab === "jobs" ? styles.navDotActive : styles.navDotInactive]} />
          </View>
          <HugeiconsIcon
            icon={Briefcase01Icon}
            size={22}
            color={activeTab === "jobs" ? "#1D9E75" : "#9CA3AF"}
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === "jobs" ? styles.navLabelActive : styles.navLabelInactive,
            ]}
          >
            Jobs
          </Text>
        </TouchableOpacity>

        {/* Add Tab */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab("add")}
        >
          <View style={styles.navDotContainer}>
            <View style={[styles.navDot, activeTab === "add" ? styles.navDotActive : styles.navDotInactive]} />
          </View>
          <HugeiconsIcon
            icon={Add01Icon}
            size={22}
            color={activeTab === "add" ? "#1D9E75" : "#9CA3AF"}
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === "add" ? styles.navLabelActive : styles.navLabelInactive,
            ]}
          >
            Add
          </Text>
        </TouchableOpacity>

        {/* Profile Tab */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab("profile")}
        >
          <View style={styles.navDotContainer}>
            <View style={[styles.navDot, activeTab === "profile" ? styles.navDotActive : styles.navDotInactive]} />
          </View>
          <HugeiconsIcon
            icon={UserIcon}
            size={22}
            color={activeTab === "profile" ? "#1D9E75" : "#9CA3AF"}
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === "profile" ? styles.navLabelActive : styles.navLabelInactive,
            ]}
          >
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFDFB",
  },
  mainContent: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: "row",
    height: 76,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#E6ECE9",
    paddingBottom: Platform.OS === "ios" ? 20 : 10,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  navDotContainer: {
    height: 6,
    marginBottom: 4,
    justifyContent: "center",
  },
  navDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  navDotActive: {
    backgroundColor: "#1D9E75",
  },
  navDotInactive: {
    backgroundColor: "transparent",
  },
  navLabel: {
    fontSize: 11,
    fontFamily: "SpaceGrotesk_500Medium",
    marginTop: 4,
  },
  navLabelActive: {
    color: "#1D9E75",
  },
  navLabelInactive: {
    color: "#9CA3AF",
  },
});