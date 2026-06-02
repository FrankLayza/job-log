import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Text, TextInput } from "react-native-paper";
import {
  useFonts,
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_700Bold,
} from "@expo-google-fonts/space-grotesk";
import * as SplashScreen from "expo-splash-screen";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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

  if (!fontsLoaded) return null;
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineLarge" style={styles.headerTitle}>
          Create Account
        </Text>
        <Text style={styles.headerSub}>
          Start tracking your applications
        </Text>
      </View>
      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Full Name</Text>
          <TextInput
            placeholder="Full Name"
            value={name}
            onChangeText={setName}
            mode="outlined"
            outlineStyle={styles.formInputOutline}
            style={styles.formInput}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Email address</Text>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            outlineStyle={styles.formInputOutline}
            style={styles.formInput}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Password</Text>
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            outlineStyle={styles.formInputOutline}
            style={styles.formInput}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Confirm Password</Text>
          <TextInput
            placeholder="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            mode="outlined"
            outlineStyle={styles.formInputOutline}
            style={styles.formInput}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1D9E75",
  },
  header: {
    marginTop: 60,
    marginBottom: 20,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  headerTitle: {
    fontWeight: "bold",
    fontFamily: "SpaceGrotesk_700Bold",
    color: "#fff"
  },
  headerSub: {
    fontFamily: "SpaceGrotesk_400Regular",
    color: "#fff",
    fontWeight: 100
  },
  form: {
    width: "100%",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: "#fff",
    padding: 25,
    gap: 16
  },
  inputGroup: {
    gap: 3,
    width: "100%"
  },
  inputLabel: {
    fontFamily: "SpaceGrotesk_500Medium",
    color: "#333",
    fontSize: 14
  },
  formInput: {
    backgroundColor: "#F7F9F7",
    fontFamily: "SpaceGrotesk_400Regular",
  },
  formInputOutline: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E8EDEA"
  }
});
