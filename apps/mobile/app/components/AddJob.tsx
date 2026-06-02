import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import { HugeiconsIcon } from "@hugeicons/react-native";
import {
  Briefcase01Icon,
  UserIcon,
  DollarIcon,
  LinkIcon,
} from "@hugeicons/core-free-icons";
import { apiFetch } from "../utils/api";

interface AddJobProps {
  onSuccess: () => void;
}

export default function AddJob({ onSuccess }: AddJobProps) {
  const [formCompany, setFormCompany] = useState("");
  const [formRole, setFormRole] = useState("");
  const [formStatus, setFormStatus] = useState<string>("APPLIED");
  const [formSalary, setFormSalary] = useState("");
  const [formUrl, setFormUrl] = useState("");
  const [formNotes, setFormNotes] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const handleCreateJob = async () => {
    if (!formCompany.trim() || !formRole.trim()) {
      setFormError("Company and Position/Role are required");
      return;
    }

    setFormError("");
    setFormSuccess("");
    setFormLoading(true);

    try {
      await apiFetch("/jobs/create", {
        method: "POST",
        body: JSON.stringify({
          company: formCompany,
          role: formRole,
          status: formStatus,
          salary: formSalary || undefined,
          url: formUrl || undefined,
          notes: formNotes || undefined,
          appliedAt: new Date().toISOString(),
        }),
      });

      setFormSuccess("Application logged successfully!");
      setFormCompany("");
      setFormRole("");
      setFormStatus("APPLIED");
      setFormSalary("");
      setFormUrl("");
      setFormNotes("");

      setTimeout(() => {
        setFormSuccess("");
        onSuccess();
      }, 1200);

    } catch (err: any) {
      setFormError(err.message || "Failed to log job application");
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.addHeader}>
        <Text variant="headlineLarge" style={styles.addHeaderTitle}>
          Log Job
        </Text>
        <Text style={styles.addHeaderSub}>Keep track of a new job opportunity</Text>
      </View>

      <View style={styles.addForm}>
        {formError ? <Text style={styles.formErrorText}>{formError}</Text> : null}
        {formSuccess ? <Text style={styles.formSuccessText}>{formSuccess}</Text> : null}

        {/* Company Input */}
        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>Company Name *</Text>
          <TextInput
            placeholder="e.g. Google, Stripe"
            value={formCompany}
            onChangeText={setFormCompany}
            mode="outlined"
            dense
            style={styles.formInput}
            outlineStyle={styles.formInputOutline}
            left={<TextInput.Icon icon={() => <HugeiconsIcon icon={Briefcase01Icon} size={20} color="#9CA3AF" />} />}
          />
        </View>

        {/* Role Input */}
        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>Job Title / Role *</Text>
          <TextInput
            placeholder="e.g. Frontend Engineer"
            value={formRole}
            onChangeText={setFormRole}
            mode="outlined"
            dense
            style={styles.formInput}
            outlineStyle={styles.formInputOutline}
            left={<TextInput.Icon icon={() => <HugeiconsIcon icon={UserIcon} size={20} color="#9CA3AF" />} />}
          />
        </View>

        {/* Status Selector */}
        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>Application Status</Text>
          <View style={styles.statusSelectorGrid}>
            {[
              { key: "APPLIED", label: "Applied" },
              { key: "INTERVIEWING", label: "Interview" },
              { key: "OFFER", label: "Offer" },
              { key: "REJECTED", label: "Rejected" },
            ].map((status) => {
              const isSelected = formStatus === status.key;
              return (
                <TouchableOpacity
                  key={status.key}
                  style={[
                    styles.statusSelectorChip,
                    isSelected && styles.statusSelectorChipActive,
                  ]}
                  onPress={() => setFormStatus(status.key)}
                >
                  <Text
                    style={[
                      styles.statusSelectorChipText,
                      isSelected && styles.statusSelectorChipTextActive,
                    ]}
                  >
                    {status.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Salary Input */}
        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>Salary (Optional)</Text>
          <TextInput
            placeholder="e.g. $120,000/yr"
            value={formSalary}
            onChangeText={setFormSalary}
            mode="outlined"
            dense
            style={styles.formInput}
            outlineStyle={styles.formInputOutline}
            left={<TextInput.Icon icon={() => <HugeiconsIcon icon={DollarIcon} size={20} color="#9CA3AF" />} />}
          />
        </View>

        {/* URL Input */}
        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>Job Posting URL (Optional)</Text>
          <TextInput
            placeholder="https://..."
            value={formUrl}
            onChangeText={setFormUrl}
            mode="outlined"
            dense
            style={styles.formInput}
            outlineStyle={styles.formInputOutline}
            left={<TextInput.Icon icon={() => <HugeiconsIcon icon={LinkIcon} size={20} color="#9CA3AF" />} />}
          />
        </View>

        {/* Notes Input */}
        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>Notes (Optional)</Text>
          <TextInput
            placeholder="Any details, interviewer names, or updates..."
            value={formNotes}
            onChangeText={setFormNotes}
            mode="outlined"
            multiline
            numberOfLines={4}
            style={[styles.formInput, styles.formTextArea]}
            outlineStyle={styles.formInputOutline}
          />
        </View>

        <Button
          mode="contained"
          style={styles.formSubmitButton}
          onPress={handleCreateJob}
          loading={formLoading}
          disabled={formLoading}
        >
          <Text style={styles.formSubmitButtonText}>Log Application</Text>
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
  addHeader: {
    paddingHorizontal: 24,
    paddingTop: Platform.OS === "ios" ? 60 : 30,
    paddingBottom: 20,
  },
  addHeaderTitle: {
    fontSize: 28,
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#111827",
    marginBottom: 4,
  },
  addHeaderSub: {
    fontSize: 14,
    fontFamily: "SpaceGrotesk_400Regular",
    color: "#6B7280",
  },
  addForm: {
    backgroundColor: "#fff",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E6ECE9",
    padding: 24,
    marginHorizontal: 24,
    gap: 16,
  },
  formGroup: {
    gap: 6,
  },
  formLabel: {
    fontSize: 14,
    fontFamily: "SpaceGrotesk_500Medium",
    color: "#374151",
  },
  formInput: {
    backgroundColor: "#F9FBFA",
    fontSize: 14,
    fontFamily: "SpaceGrotesk_400Regular",
  },
  formInputOutline: {
    borderRadius: 12,
    borderColor: "#E6ECE9",
    borderWidth: 1,
  },
  formTextArea: {
    height: 100,
    textAlignVertical: "top",
  },
  statusSelectorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 4,
  },
  statusSelectorChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "transparent",
  },
  statusSelectorChipActive: {
    backgroundColor: "#E6F5F0",
    borderColor: "#1D9E75",
  },
  statusSelectorChipText: {
    fontSize: 13,
    fontFamily: "SpaceGrotesk_500Medium",
    color: "#4B5563",
  },
  statusSelectorChipTextActive: {
    color: "#1D9E75",
    fontFamily: "SpaceGrotesk_700Bold",
  },
  formSubmitButton: {
    backgroundColor: "#1D9E75",
    paddingVertical: 6,
    borderRadius: 16,
    marginTop: 10,
  },
  formSubmitButtonText: {
    color: "#fff",
    fontFamily: "SpaceGrotesk_700Bold",
    fontSize: 16,
  },
  formErrorText: {
    color: "#DC2626",
    fontFamily: "SpaceGrotesk_500Medium",
    fontSize: 13,
    backgroundColor: "#FDEAEB",
    padding: 10,
    borderRadius: 10,
    textAlign: "center",
  },
  formSuccessText: {
    color: "#1D9E75",
    fontFamily: "SpaceGrotesk_500Medium",
    fontSize: 13,
    backgroundColor: "#E6F5F0",
    padding: 10,
    borderRadius: 10,
    textAlign: "center",
  },
});
