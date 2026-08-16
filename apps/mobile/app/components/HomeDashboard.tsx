import React from "react";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Button, Text } from "react-native-paper";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { CheckCheckIcon } from "@hugeicons/core-free-icons";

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

interface HomeDashboardProps {
  user: { name: string; email: string } | null;
  jobs: JobApplication[];
  loading: boolean;
  onNavigateToAdd: () => void;
  onNavigateToJobs: () => void;
  onNavigateToProfile: () => void;
}

export default function HomeDashboard({
  user,
  jobs,
  loading,
  onNavigateToAdd,
  onNavigateToJobs,
  onNavigateToProfile,
}: HomeDashboardProps) {
  // Date Formatting Helper
  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    return `${months[date.getMonth()]} ${date.getDate()}`;
  };

  // Get status color mappings
  const getStatusColor = (status: string) => {
    const normStatus = status?.toUpperCase() || "";
    if (normStatus.includes("INTERVIEW")) {
      return { bg: "#FDF1E2", text: "#D97706", label: "Interview" };
    }
    if (normStatus === "OFFER" || normStatus === "ACCEPTED") {
      return { bg: "#EBF5E6", text: "#4F8A10", label: "Offer" };
    }
    if (normStatus === "REJECTED" || normStatus === "WITHDRAWN") {
      return { bg: "#FDEAEB", text: "#DC2626", label: "Rejected" };
    }
    return { bg: "#E6F0FA", text: "#2563EB", label: "Applied" };
  };

  // Get Initials for Avatar
  const getUserInitials = () => {
    if (!user || !user.name) return "AF";
    const parts = user.name.split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return user.name.substring(0, 2).toUpperCase();
  };

  // Get Greeting message based on local time
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "Good morning ☀️";
    if (hours < 17) return "Good afternoon 🌤️";
    return "Good evening 🌙";
  };

  // Stats Computation
  const stats = {
    total: jobs.length,
    interviews: jobs.filter(j => j.status?.toUpperCase().includes("INTERVIEW")).length,
    offers: jobs.filter(j => j.status?.toUpperCase() === "OFFER" || j.status?.toUpperCase() === "ACCEPTED").length,
    rejected: jobs.filter(j => j.status?.toUpperCase() === "REJECTED").length,
  };

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerWelcomeContainer}>
          <Text style={styles.headerGreeting}>{getGreeting()}</Text>
          <Text variant="headlineLarge" style={styles.headerName}>
            {user?.name || "Anthony Frank"}
          </Text>
        </View>
        <View style={styles.profileAvatar}>
          <TouchableOpacity onPress={onNavigateToProfile}>
            <Text style={styles.profileAvatarText}>{getUserInitials()}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={[styles.statBox, { backgroundColor: "#E6F5F0" }]}>
          <Text style={[styles.statValue, { color: "#1D9E75" }]}>{stats.total}</Text>
          <Text style={styles.statLabel}>Total applied</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: "#FDF1E2" }]}>
          <Text style={[styles.statValue, { color: "#D97706" }]}>{stats.interviews}</Text>
          <Text style={styles.statLabel}>Interviews</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: "#EBF5E6" }]}>
          <Text style={[styles.statValue, { color: "#4F8A10" }]}>{stats.offers}</Text>
          <Text style={styles.statLabel}>Offers</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: "#FDEAEB" }]}>
          <Text style={[styles.statValue, { color: "#DC2626" }]}>{stats.rejected}</Text>
          <Text style={styles.statLabel}>Rejected</Text>
        </View>
      </View>

      {/* Recent Activity List */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Recent activity</Text>

        {loading ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#1D9E75" />
          </View>
        ) : jobs.length === 0 ? (
          /* Beautiful Fallback UI */
          <View style={styles.fallbackContainer}>
            <View style={styles.fallbackIconWrapper}>
              <HugeiconsIcon icon={CheckCheckIcon} size={40} color="#1D9E75" />
            </View>
            <Text style={styles.fallbackTitle}>No applications logged yet</Text>
            <Text style={styles.fallbackSubtitle}>
              Keep track of all your job searches, interviews, and offers in one elegant dashboard.
            </Text>
            <Button
              mode="contained"
              style={styles.fallbackButton}
              onPress={onNavigateToAdd}
            >
              <Text style={styles.fallbackButtonText}>Log your first job</Text>
            </Button>
          </View>
        ) : (
          <View style={styles.activityList}>
            {jobs.slice(0, 4).map((item) => {
              const colors = getStatusColor(item.status);
              return (
                <View key={item.id} style={styles.activityCard}>
                  <View style={styles.cardLeft}>
                    <View style={styles.companyAvatar}>
                      <Text style={styles.avatarText}>
                        {item.company.charAt(0).toUpperCase()}
                      </Text>
                    </View>
                    <View style={styles.cardDetails}>
                      <Text style={styles.cardCompanyName}>{item.company}</Text>
                      <Text style={styles.cardSubText}>
                        {item.role} • {formatDate(item.appliedAt)}
                      </Text>
                    </View>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: colors.bg }]}>
                    <Text style={[styles.statusBadgeText, { color: colors.text }]}>
                      {colors.label}
                    </Text>
                  </View>
                </View>
              );
            })}
            {jobs.length > 4 && (
              <TouchableOpacity
                style={styles.viewAllButton}
                onPress={onNavigateToJobs}
              >
                <Text style={styles.viewAllText}>View All Applications</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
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
  centerContainer: {
    padding: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: Platform.OS === "ios" ? 60 : 30,
    paddingBottom: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F7F5",
  },
  headerWelcomeContainer: {
    flex: 1,
  },
  headerGreeting: {
    fontSize: 14,
    fontFamily: "SpaceGrotesk_400Regular",
    color: "#6B7280",
    marginBottom: 2,
  },
  headerName: {
    fontSize: 24,
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#111827",
  },
  profileAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1D9E75",
    justifyContent: "center",
    alignItems: "center",
  },
  profileAvatarText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "SpaceGrotesk_700Bold",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 16,
    gap: 12,
  },
  statBox: {
    flex: 1,
    minWidth: "45%",
    borderRadius: 16,
    padding: 18,
    justifyContent: "center",
  },
  statValue: {
    fontSize: 28,
    fontFamily: "SpaceGrotesk_700Bold",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontFamily: "SpaceGrotesk_500Medium",
    color: "#4B5563",
  },
  sectionContainer: {
    paddingHorizontal: 24,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#111827",
    marginBottom: 16,
  },
  activityList: {
    gap: 12,
  },
  activityCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E6ECE9",
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
      web: {
        boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.05)",
      },
    }),
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  companyAvatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#EBF5E6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#1D9E75",
  },
  cardDetails: {
    flex: 1,
  },
  cardCompanyName: {
    fontSize: 15,
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#111827",
    marginBottom: 2,
  },
  cardSubText: {
    fontSize: 12,
    fontFamily: "SpaceGrotesk_400Regular",
    color: "#6B7280",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusBadgeText: {
    fontSize: 12,
    fontFamily: "SpaceGrotesk_700Bold",
  },
  viewAllButton: {
    alignItems: "center",
    paddingVertical: 12,
    marginTop: 8,
  },
  viewAllText: {
    fontSize: 14,
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#1D9E75",
  },
  fallbackContainer: {
    padding: 30,
    borderRadius: 24,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E6ECE9",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  fallbackIconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#E6F5F0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  fallbackTitle: {
    fontSize: 18,
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#111827",
    marginBottom: 8,
    textAlign: "center",
  },
  fallbackSubtitle: {
    fontSize: 13,
    fontFamily: "SpaceGrotesk_400Regular",
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  fallbackButton: {
    backgroundColor: "#1D9E75",
    borderRadius: 16,
    paddingHorizontal: 8,
  },
  fallbackButtonText: {
    color: "#fff",
    fontFamily: "SpaceGrotesk_700Bold",
    fontSize: 14,
  },
});
