import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Colors } from "../constants/theme";
import { useRouter } from "expo-router";

type Status =
  | "assigned"
  | "on_the_way"
  | "arrived"
  | "collection"
  | "invoice"
  | "done";

export default function OrderDetails() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("assigned");
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [otp, setOtp] = useState("");

  function nextStep() {
        if (status === "assigned") {
            setStatus("on_the_way");
        } else if (status === "on_the_way") {
            setStatus("arrived");
        } else if (status === "arrived") {
            Alert.alert(
                "Enter OTP",
                "Enter OTP received by customer",
                [
                    { text: "Cancel", style: "cancel" },
                    {
                        text: "Verify",
                        onPress: () => setStatus("collection"),
                    }
                ]
            );
        } else if (status === "collection") {
            router.push("/collection");
        } else if (status === "invoice") {
            setStatus("done");
        }
    }

  const rejectOrder = () => {
    Alert.alert("Order Rejected");
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Order ORD001</Text>

      {/* STATUS STEPS */}
      <View style={styles.steps}>
        {["Assigned", "On The Way", "Arrived", "Collection", "Invoice"].map(
          (s, i) => (
            <View key={i} style={styles.stepItem}>
              <View
                style={[
                  styles.stepCircle,
                  i <= getStepIndex(status) && styles.stepActive,
                ]}
              >
                <Text style={styles.stepNumber}>{i + 1}</Text>
              </View>
              <Text style={styles.stepLabel}>{s}</Text>
            </View>
          )
        )}
      </View>

      {/* PICKUP DETAILS */}
      <View style={styles.card}>
        <Text style={styles.title}>Pickup Details</Text>
        <Text style={styles.bold}>Andheri West</Text>
        <Text style={styles.gray}>Landmark: Near Metro Station</Text>
        <Text style={styles.bold}>Amit Shah</Text>
        <Text style={styles.gray}>+91 91234 56789</Text>
      </View>

      {/* ACTION BUTTON */}
      {status !== "done" && (
        <TouchableOpacity style={styles.primaryBtn} onPress={nextStep}>
          <Text style={styles.primaryText}>{getButtonText(status)}</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.secondaryBtn} onPress={rejectOrder}>
        <Text>Reject Order</Text>
      </TouchableOpacity>
    </View>
  );
}

const getButtonText = (status: Status) => {
  switch (status) {
    case "assigned":
      return "Accept Order";
    case "on_the_way":
      return "Mark Arrived";
    case "arrived":
      return "Enter OTP";
    case "collection":
      return "Proceed to Collection";
    case "invoice":
      return "Submit Invoice";
    default:
      return "";
  }
};

const getStepIndex = (status: Status) => {
  switch (status) {
    case "assigned":
      return 0;
    case "on_the_way":
      return 1;
    case "arrived":
      return 2;
    case "collection":
      return 3;
    case "invoice":
      return 4;
    default:
      return 5;
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    padding: 16,
  },
  heading: { fontSize: 20, fontWeight: "700", marginBottom: 10 },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginVertical: 12,
  },
  title: { fontWeight: "600", marginBottom: 6 },
  bold: { fontWeight: "600" },
  gray: { color: Colors.light.gray },

  primaryBtn: {
    backgroundColor: Colors.light.primary,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  primaryText: { color: "#fff", fontWeight: "600" },

  secondaryBtn: {
    padding: 14,
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 12,
  },

  steps: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 12,
  },
  stepItem: { alignItems: "center" },
  stepCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  stepActive: {
    backgroundColor: Colors.light.primary,
  },
  stepNumber: { color: "#fff", fontWeight: "600" },
  stepLabel: { fontSize: 10, marginTop: 4 },
});
