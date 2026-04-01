import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Theme } from "../constants/theme";
import { verifyOtp } from "../services/authService";

export default function VerifyOtp() {
  const router = useRouter();
  const { phone } = useLocalSearchParams();
  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    if (!phone) {
      alert("Phone number is missing");
      return;
    }
    const cleanOtp = String(otp || "").trim();
    if (cleanOtp.length !== 4) {
      alert("OTP must be 4 digits");
      return;
    }

    const res = await verifyOtp(phone as string, cleanOtp);
    if (!res.success) {
      alert(res.error || "Verification failed");
      return;
    }

    if (res.status === "unverified") {
      router.replace("/upload-docs");
    } else if (res.status === "pending") {
      router.replace("/waiting");
    } else if (res.status === "approved") {
      router.replace("/(tabs)");
    } else {
      // Fallback for missing status or unexpected flow
      router.replace("/(tabs)");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify OTP</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={4}
        placeholder="Enter 4-digit OTP"
        value={otp}
        onChangeText={setOtp}
      />

      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>Verify & Continue</Text>
      </TouchableOpacity>

      <Text style={styles.demo}>Demo OTP: 1234</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "80%",
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: Theme.primary,
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: { color: "white" },
  demo: { marginTop: 10, color: Theme.gray },
});

