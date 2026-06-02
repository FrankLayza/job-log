import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import { useRouter } from "expo-router";
import { HugeiconsIcon } from "@hugeicons/react-native";
import {
  UserIcon,
  MailIcon,
  LockIcon,
  CheckCheckIcon,
} from "@hugeicons/core-free-icons";
import {
  useFonts,
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_700Bold,
} from "@expo-google-fonts/space-grotesk";
import * as SplashScreen from "expo-splash-screen";
import { apiFetch, setStorageItem } from "../utils/api";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });

      if (res.token) {
        await setStorageItem("token", res.token);
        if (res.user) {
          await setStorageItem("user", JSON.stringify(res.user));
        }
        router.replace("/dashboard");
      } else {
        setError(res.message || "Failed to create account");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Registration failed. Try a different email.");
    } finally {
      setLoading(false);
    }
  };

  if (!fontsLoaded) return null;

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <HugeiconsIcon icon={CheckCheckIcon} size={26} color="#fff" />
          </View>
          <Text variant="headlineLarge" style={styles.headerTitle}>
            Create account
          </Text>
          <Text style={styles.headerSub}>Start tracking your applications</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Full name</Text>
            <TextInput
              placeholder="Anthony Frank"
              placeholderTextColor="#B0B9B5"
              value={name}
              onChangeText={setName}
              mode="outlined"
              dense={true}
              left={
                <TextInput.Icon
                  icon={() => (
                    <HugeiconsIcon icon={UserIcon} size={20} color="#9CA3AF" />
                  )}
                />
              }
              outlineStyle={styles.formInputOutline}
              style={styles.formInput}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email address</Text>
            <TextInput
              placeholder="frankez478@gmail.com"
              placeholderTextColor="#B0B9B5"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              dense={true}
              left={
                <TextInput.Icon
                  icon={() => (
                    <HugeiconsIcon icon={MailIcon} size={20} color="#9CA3AF" />
                  )}
                />
              }
              outlineStyle={styles.formInputOutline}
              style={styles.formInput}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              placeholder="Create a strong password"
              placeholderTextColor="#B0B9B5"
              value={password}
              onChangeText={setPassword}
              mode="outlined"
              dense={true}
              secureTextEntry
              left={
                <TextInput.Icon
                  icon={() => (
                    <HugeiconsIcon icon={LockIcon} size={20} color="#9CA3AF" />
                  )}
                />
              }
              outlineStyle={styles.formInputOutline}
              style={styles.formInput}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Confirm password</Text>
            <TextInput
              placeholder="Repeat your password"
              placeholderTextColor="#B0B9B5"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              mode="outlined"
              dense={true}
              secureTextEntry
              left={
                <TextInput.Icon
                  icon={() => (
                    <HugeiconsIcon icon={LockIcon} size={20} color="#9CA3AF" />
                  )}
                />
              }
              outlineStyle={styles.formInputOutline}
              style={styles.formInput}
            />
          </View>

          <Text style={styles.formTerms}>
            By signing up you agree to our{" "}
            <Text style={styles.formTermsHighlight}>Terms of Service</Text>
            {"\n"}and{" "}
            <Text style={styles.formTermsHighlight}>Privacy Policy</Text>
          </Text>

          {error ? (
            <Text style={styles.formErrorText}>{error}</Text>
          ) : null}

          <Button
            style={styles.formButton}
            mode="contained"
            onPress={handleRegister}
            loading={loading}
            disabled={loading}
          >
            <Text variant="titleMedium" style={styles.formButtonText}>
              Create account
            </Text>
          </Button>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Text
              style={styles.footerLink}
              onPress={() => router.push("/login")}
            >
              Sign in
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: "#1D9E75",
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#1D9E75",
    justifyContent: "space-between",
  },
  header: {
    marginBottom: 15,
    alignItems: "center",
    padding: 20,
  },
  logoCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#fff",
    marginBottom: 4,
  },
  headerSub: {
    fontSize: 15,
    fontFamily: "SpaceGrotesk_400Regular",
    color: "rgba(255, 255, 255, 0.8)",
  },
  form: {
    flex: 1,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 40,
    gap: 16,
  },
  inputGroup: {
    gap: 4,
    width: "100%",
  },
  inputLabel: {
    fontFamily: "SpaceGrotesk_500Medium",
    color: "#374151",
    fontSize: 14,
  },
  formInput: {
    backgroundColor: "#F8FAF9",
    fontFamily: "SpaceGrotesk_400Regular",
    height: 42,
    fontSize: 14,
  },
  formInputOutline: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E6ECE9",
  },
  formTerms: {
    textAlign: "center",
    marginVertical: 4,
    fontSize: 12,
    fontFamily: "SpaceGrotesk_400Regular",
    color: "#9CA3AF",
    lineHeight: 18,
  },
  formTermsHighlight: {
    color: "#6B7280",
    textDecorationLine: "underline",
  },
  formButton: {
    backgroundColor: "#1D9E75",
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    marginTop: 8,
  },
  formButtonText: {
    color: "#fff",
    fontFamily: "SpaceGrotesk_700Bold",
    fontSize: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 8,
  },
  footerText: {
    color: "#9CA3AF",
    fontFamily: "SpaceGrotesk_400Regular",
    fontSize: 14,
  },
  footerLink: {
    color: "#1D9E75",
    fontFamily: "SpaceGrotesk_700Bold",
    fontSize: 14,
  },
  formErrorText: {
    color: "#DC2626",
    fontFamily: "SpaceGrotesk_500Medium",
    fontSize: 13,
    backgroundColor: "#FDEAEB",
    padding: 10,
    borderRadius: 10,
    textAlign: "center",
    marginTop: 4,
  },
});
