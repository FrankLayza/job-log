import React from "react";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { MailIcon, UserIcon } from "@hugeicons/core-free-icons";

interface UserProfileProps {
  user: { name: string; email: string } | null;
  onLogout: () => void;
}

export default function UserProfile({ user, onLogout }: UserProfileProps) {
  const getUserInitials = () => {
    if (!user || !user.name) return "";
    const parts = user.name.split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return user.name.substring(0, 2).toUpperCase();
  };

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.profileHeader}>
        <View style={styles.profileBigAvatar}>
          <Text style={styles.profileBigAvatarText}>{getUserInitials()}</Text>
        </View>
        <Text variant="headlineMedium" style={styles.profileName}>
          {user?.name}
        </Text>
        <Text style={styles.profileEmail}>{user?.email}</Text>
      </View>

      <View style={styles.profileSection}>
        <Text style={styles.profileSectionTitle}>Account settings</Text>

        <View style={styles.profileCard}>
          <View style={styles.profileRow}>
            <View style={styles.profileRowIconWrapper}>
              <HugeiconsIcon icon={UserIcon} size={20} color="#1D9E75" />
            </View>
            <View style={styles.profileRowDetails}>
              <Text style={styles.profileRowLabel}>Name</Text>
              <Text style={styles.profileRowValue}>{user?.name}</Text>
            </View>
          </View>

          <View style={styles.profileRow}>
            <View style={styles.profileRowIconWrapper}>
              <HugeiconsIcon icon={MailIcon} size={20} color="#1D9E75" />
            </View>
            <View style={styles.profileRowDetails}>
              <Text style={styles.profileRowLabel}>Email</Text>
              <Text style={styles.profileRowValue}>{user?.email}</Text>
            </View>
          </View>
        </View>

        <Button
          mode="outlined"
          style={styles.logoutButton}
          textColor="#DC2626"
          labelStyle={styles.logoutButtonText}
          onPress={onLogout}
        >
          Log out
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: "center",
    paddingTop: Platform.OS === "ios" ? 80 : 50,
    paddingBottom: 24,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F7F5",
  },
  profileBigAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#1D9E75",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  profileBigAvatarText: {
    color: "#fff",
    fontSize: 28,
    fontFamily: "SpaceGrotesk_700Bold",
  },
  profileName: {
    fontSize: 22,
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#111827",
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    fontFamily: "SpaceGrotesk_400Regular",
    color: "#6B7280",
  },
  profileSection: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  profileSectionTitle: {
    fontSize: 16,
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#374151",
    marginBottom: 12,
  },
  profileCard: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E6ECE9",
    borderRadius: 16,
    padding: 16,
    gap: 16,
    marginBottom: 24,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileRowIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#E6F5F0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  profileRowDetails: {
    flex: 1,
  },
  profileRowLabel: {
    fontSize: 11,
    fontFamily: "SpaceGrotesk_400Regular",
    color: "#9CA3AF",
    textTransform: "uppercase",
  },
  profileRowValue: {
    fontSize: 14,
    fontFamily: "SpaceGrotesk_500Medium",
    color: "#111827",
  },
  logoutButton: {
    borderColor: "#DC2626",
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: "transparent",
    overflow: "hidden",
  },
  logoutButtonText: {
    color: "#DC2626",
    fontFamily: "SpaceGrotesk_700Bold",
    fontSize: 14,
  },
});
