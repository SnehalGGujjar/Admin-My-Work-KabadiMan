import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Colors } from "../constants/theme";
import { verifyOtp } from "../services/authService";

export default function VerifyOtp() {
  const router = useRouter();
  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    const res = await verifyOtp(otp);
    if (!res.success) {
      alert(res.error);
      return;
    }
    router.replace("/onboarding");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify OTP</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={6}
        placeholder="Enter 6-digit OTP"
        value={otp}
        onChangeText={setOtp}
      />

      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>Verify & Continue</Text>
      </TouchableOpacity>

      <Text style={styles.demo}>Demo OTP: 123456</Text>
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
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: { color: "white" },
  demo: { marginTop: 10, color: Colors.gray },
});

