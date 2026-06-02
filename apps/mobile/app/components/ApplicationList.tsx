import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { Add01Icon, Search01Icon } from "@hugeicons/core-free-icons";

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

interface ApplicationListProps {
  jobs: JobApplication[];
  loading: boolean;
  refreshing: boolean;
  onRefresh: () => void;
  onNavigateToAdd: () => void;
}

export default function ApplicationList({
  jobs,
  loading,
  refreshing,
  onRefresh,
  onNavigateToAdd,
}: ApplicationListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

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

  // Filter and Search Logic
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.role.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedFilter === "All") return matchesSearch;
    
    const colors = getStatusColor(job.status);
    return matchesSearch && colors.label === selectedFilter;
  });

  const renderItem = ({ item }: { item: JobApplication }) => {
    const colors = getStatusColor(item.status);
    return (
      <View style={styles.activityCard}>
        <View style={styles.cardLeft}>
          <View style={styles.companyAvatar}>
            <Text style={styles.avatarText}>{item.company.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.cardDetails}>
            <Text style={styles.cardCompanyName}>{item.company}</Text>
            <Text style={styles.cardSubText}>
              {item.role} • {formatDate(item.appliedAt)}
            </Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: colors.bg }]}>
          <Text style={[styles.statusBadgeText, { color: colors.text }]}>{colors.label}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.tabContainer}>
      {/* Header */}
      <View style={styles.jobsHeader}>
        <Text variant="headlineLarge" style={styles.jobsHeaderTitle}>
          Applications
        </Text>
        <TouchableOpacity style={styles.plusButton} onPress={onNavigateToAdd}>
          <HugeiconsIcon icon={Add01Icon} size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchIconWrapper}>
          <HugeiconsIcon icon={Search01Icon} size={18} color="#9CA3AF" />
        </View>
        <TextInput
          placeholder="Search applications..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
          mode="flat"
          underlineColor="transparent"
          activeUnderlineColor="transparent"
        />
      </View>

      {/* Filter Chips */}
      <View style={styles.chipsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsScroll}
        >
          {["All", "Applied", "Interview", "Offer", "Rejected"].map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <TouchableOpacity
                key={filter}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* List */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#1D9E75" />
        </View>
      ) : filteredJobs.length === 0 ? (
        /* Fallback UI when no matching results */
        <View style={styles.fallbackContainer}>
          <View style={styles.fallbackIconWrapper}>
            <HugeiconsIcon icon={Search01Icon} size={36} color="#1D9E75" />
          </View>
          <Text style={styles.fallbackTitle}>No applications found</Text>
          <Text style={styles.fallbackSubtitle}>
            We couldn't find any job application matching your search or filters. Try adjusting them.
          </Text>
          <Button
            mode="outlined"
            style={styles.fallbackClearButton}
            onPress={() => {
              setSearchQuery("");
              setSelectedFilter("All");
            }}
          >
            <Text style={styles.fallbackClearButtonText}>Clear filters</Text>
          </Button>
        </View>
      ) : (
        <FlatList
          data={filteredJobs}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onRefresh={onRefresh}
          refreshing={refreshing}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    flex: 1,
    paddingBottom: 20,
  },
  centerContainer: {
    padding: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  jobsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: Platform.OS === "ios" ? 60 : 30,
    paddingBottom: 16,
  },
  jobsHeaderTitle: {
    fontSize: 28,
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#111827",
  },
  plusButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#1D9E75",
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E6ECE9",
    borderRadius: 14,
    marginHorizontal: 24,
    marginBottom: 16,
    paddingHorizontal: 12,
    height: 46,
  },
  searchIconWrapper: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: "transparent",
    fontSize: 14,
    fontFamily: "SpaceGrotesk_400Regular",
    height: "100%",
  },
  chipsContainer: {
    marginBottom: 16,
  },
  chipsScroll: {
    paddingHorizontal: 24,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 14,
    backgroundColor: "#F3F4F6",
  },
  chipActive: {
    backgroundColor: "#1D9E75",
  },
  chipText: {
    fontSize: 13,
    fontFamily: "SpaceGrotesk_500Medium",
    color: "#4B5563",
  },
  chipTextActive: {
    color: "#fff",
  },
  listContent: {
    paddingBottom: 40,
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
    marginHorizontal: 24,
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
  fallbackContainer: {
    padding: 30,
    borderRadius: 24,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E6ECE9",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 24,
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
  fallbackClearButton: {
    borderColor: "#1D9E75",
    borderRadius: 16,
  },
  fallbackClearButtonText: {
    color: "#1D9E75",
    fontFamily: "SpaceGrotesk_700Bold",
  },
});
