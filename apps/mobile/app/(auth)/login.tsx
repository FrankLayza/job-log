import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import { useRouter } from "expo-router";
import { HugeiconsIcon } from "@hugeicons/react-native";
import {
  MailIcon,
  LockIcon,
  CheckCheckIcon,
  GoogleIcon,
} from "@hugeicons/core-free-icons";
import {
  useFonts,
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_700Bold,
} from "@expo-google-fonts/space-grotesk";
import * as SplashScreen from "expo-splash-screen";
import { apiFetch, setStorageItem } from "../utils/api";
import { Platform } from "react-native";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
          clientType: Platform.OS === "web" ? "web" : "mobile",
        }),
      });

      if (res.token) {
        await setStorageItem("token", res.token);
        if (res.user) {
          await setStorageItem("user", JSON.stringify(res.user));
        }
        router.replace("/dashboard");
      } else {
        setError(res.message || "Failed to log in");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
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
            Welcome back
          </Text>
          <Text style={styles.headerSub}>Sign in to your ApplyLog account</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email address</Text>
            <TextInput
              placeholder="example@gmail.com"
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
              placeholder="Your password"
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

          <Text
            style={styles.forgotPasswordLink}
            onPress={() => console.log("Forgot password press")}
          >
            Forgot password?
          </Text>
          <Button
            style={styles.formButton}
            mode="contained"
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
          >
            <Text variant="titleMedium" style={styles.formButtonText}>
              Sign in
            </Text>
          </Button>

          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <Button
            style={styles.googleButton}
            mode="outlined"
            icon={() => (
              <HugeiconsIcon icon={GoogleIcon} size={18} color="#374151" />
            )}
            onPress={() => console.log("Google press")}
          >
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </Button>

          {error ? <Text style={styles.formErrorText}>{error}</Text> : null}

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Text
              style={styles.footerLink}
              onPress={() => router.push("/register")}
            >
              Create one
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
    marginTop: 40,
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
  forgotPasswordLink: {
    alignSelf: "flex-end",
    color: "#1D9E75",
    fontFamily: "SpaceGrotesk_700Bold",
    fontSize: 14,
    marginTop: -4,
    marginBottom: 4,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E6ECE9",
  },
  dividerText: {
    marginHorizontal: 10,
    color: "#9CA3AF",
    fontFamily: "SpaceGrotesk_400Regular",
    fontSize: 12,
  },
  googleButton: {
    backgroundColor: "#fff",
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    borderColor: "#E6ECE9",
    borderWidth: 1,
  },
  googleButtonText: {
    fontFamily: "SpaceGrotesk_500Medium",
    fontSize: 14,
    color: "#374151",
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
