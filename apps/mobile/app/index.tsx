// import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import {
  useFonts,
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_700Bold,
} from "@expo-google-fonts/space-grotesk";
import * as SplashScreen from "expo-splash-screen";
import { StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";
import { useRouter } from "expo-router";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { CheckCheckIcon } from "@hugeicons/core-free-icons";



SplashScreen.preventAutoHideAsync();

export default function App() {
  const [loaded] = useFonts({
    SpaceGrotesk_400Regular,
    SpaceGrotesk_500Medium,
    SpaceGrotesk_700Bold,
  });

  const router = useRouter();

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) return null;

  const handleRedirect = () => {
   router.push("/register");
  }

  return (
    <View style={styles.container}>
      <View style={styles.splashContainer}>
      <View style={styles.logoCircle}>
            <HugeiconsIcon icon={CheckCheckIcon} size={26} color="#fff" />
          </View>
        <Text variant="headlineLarge" style={styles.splashHeader}>
          ApplyLog
        </Text>
        <Text style={styles.splashSub}>
          Track every job application in one place
        </Text>
      </View>
      <Button style={styles.splashButton} mode="elevated" onPress={handleRedirect}>
        <Text variant="titleMedium" style={styles.splashButtonText}>
          Get Started
        </Text>
      </Button>
      <Text style={styles.splashLinkText} onPress={() => router.push("/login")}>
        Already have an account? Sign in
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    padding: 30,
    backgroundColor: "#D7E9E0",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
  },
  splashContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  splashHeader: {
    fontSize: 36,
    fontFamily: "SpaceGrotesk_700Bold",
  },
  splashSub: {
    color: "#6B726F",
    fontFamily: "SpaceGrotesk_400Regular",
    textAlign: "center",
    width: "100%",
    paddingHorizontal: 30,
    marginTop: 8,
  },
  splashButton: {
    backgroundColor: "#1D9E75",
    padding: 8,
    borderRadius: 10,
  },
  splashButtonText: {
    color: "#fff",
    fontFamily: "SpaceGrotesk_500Medium",
  },
  splashLinkText: {
    textAlign: "center",
    marginTop: 16,
    marginBottom: 60,
    fontFamily: "SpaceGrotesk_400Regular",
    color: "#1D9E75",
  },
  logoCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  }
});
