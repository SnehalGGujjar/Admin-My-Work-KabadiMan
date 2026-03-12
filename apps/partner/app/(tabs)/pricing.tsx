import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Colors } from "../../constants/theme";

const categories = [
  { key: "newspaper", label: "Newspaper", icon: "📰" },
  { key: "cardboard", label: "Cardboard", icon: "📦" },
  { key: "plastic", label: "Plastic", icon: "♻️" },
  { key: "metal", label: "Metal", icon: "🔩" },
  { key: "glass", label: "Glass", icon: "🍾" },
];

export default function PricingScreen() {
  const [prices, setPrices] = useState({
    newspaper: 10,
    cardboard: 8,
    plastic: 6,
    metal: 20,
    glass: 5,
  });

  const [selected, setSelected] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState("");

  const openEdit = (key: string) => {
    setSelected(key);
    setTempPrice(String(prices[key as keyof typeof prices]));
  };

  const savePrice = () => {
    if (selected) {
      setPrices({ ...prices, [selected]: Number(tempPrice) });
      setSelected(null); // closes modal
      Keyboard.dismiss();
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {/* MAIN CONTENT */}
      <ScrollView style={styles.container}>
        <Text style={styles.header}>Your Scrap Rates</Text>

        {categories.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={styles.card}
            onPress={() => openEdit(item.key)}
          >
            <Text style={styles.icon}>{item.icon}</Text>

            <View style={{ flex: 1 }}>
              <Text style={styles.label}>{item.label}</Text>
              <Text style={styles.price}>
                ₹{prices[item.key as keyof typeof prices]} / kg
              </Text>
            </View>

            <Text style={styles.edit}>Edit</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ✅ MODAL OUTSIDE SCROLLVIEW — FIXES POSITION BUG */}
      <Modal visible={!!selected} transparent animationType="fade">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.modalBg}
        >
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Update Price</Text>

            <TextInput
              keyboardType="numeric"
              value={tempPrice}
              onChangeText={setTempPrice}
              style={styles.input}
              placeholder="Enter price"
            />

            <TouchableOpacity style={styles.saveBtn} onPress={savePrice}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    padding: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: Colors.light.text,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.card,
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
  },
  icon: {
    fontSize: 34,
    marginRight: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.light.primary,
  },
  edit: {
    color: Colors.light.primary,
    fontWeight: "600",
  },

  /* MODAL */
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    width: "80%",
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  saveBtn: {
    backgroundColor: Colors.light.primary,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  saveText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
