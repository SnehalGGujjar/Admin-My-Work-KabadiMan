import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { Colors } from "../constants/theme";
import { useRouter, useLocalSearchParams } from "expo-router";
import { submitInvoice } from "../services/orderService";

const categories = [
  { name: "Plastic" },
  { name: "Paper" },
  { name: "Metal" },
  { name: "E-waste" },
  { name: "Newspaper" },
  { name: "Cardboard" },
  { name: "Glass" },
  { name: "Other" },
];

export default function CollectionScreen() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const currentOrderId = orderId || "0";

  const [selected, setSelected] = useState(categories[0]);
  const [weight, setWeight] = useState("");
  const [items, setItems] = useState<any[]>([]);

  const addItem = () => {
    if (!weight || Number(weight) <= 0) {
      Alert.alert("Error", "Enter a valid weight");
      return;
    }
    setItems([...items, { scrap_type: selected.name, weight: Number(weight) }]);
    setWeight("");
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleProceed = async () => {
    if (items.length === 0) {
      Alert.alert("Error", "Add at least one scrap item");
      return;
    }
    try {
      await submitInvoice(currentOrderId, items);
      router.push({
        pathname: "/invoice",
        params: { orderId: currentOrderId },
      } as any);
    } catch (err) {
      Alert.alert("Error", "Could not submit invoice");
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backBtn}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Add Scrap Items</Text>
      <Text style={styles.subtitle}>
        Order #{String(currentOrderId).slice(-4)}
      </Text>

      {/* Category Selector */}
      <View style={styles.row}>
        {categories.map((c) => (
          <TouchableOpacity
            key={c.name}
            style={[
              styles.categoryBtn,
              selected.name === c.name && styles.activeCategory,
            ]}
            onPress={() => setSelected(c)}
          >
            <Text
              style={[
                styles.categoryText,
                selected.name === c.name && styles.activeCategoryText,
              ]}
            >
              {c.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Weight Input */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter weight (kg)"
          keyboardType="numeric"
          value={weight}
          onChangeText={setWeight}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addItem}>
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {/* Added Items */}
      <FlatList
        data={items}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.itemCard}>
            <View>
              <Text style={styles.itemName}>{item.scrap_type}</Text>
              <Text style={styles.itemWeight}>{item.weight} kg</Text>
            </View>
            <TouchableOpacity onPress={() => removeItem(index)}>
              <Text style={styles.removeBtn}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items added yet</Text>
        }
      />

      {/* Submit */}
      {items.length > 0 && (
        <TouchableOpacity style={styles.submitBtn} onPress={handleProceed}>
          <Text style={styles.submitBtnText}>
            Submit {items.length} item{items.length > 1 ? "s" : ""} & Get
            Invoice
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: Colors.light.background,
  },
  backBtn: {
    color: Colors.light.primary,
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.light.gray,
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
    gap: 8,
  },
  categoryBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "#eee",
    borderRadius: 8,
  },
  activeCategory: {
    backgroundColor: Colors.light.primary,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
  },
  activeCategoryText: {
    color: "#fff",
  },
  inputRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
    fontSize: 15,
  },
  addBtn: {
    backgroundColor: Colors.light.primary,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  addBtnText: {
    color: "#fff",
    fontWeight: "700",
  },
  itemCard: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemName: {
    fontWeight: "600",
    fontSize: 15,
  },
  itemWeight: {
    color: Colors.light.gray,
    marginTop: 2,
  },
  removeBtn: {
    color: "#EF4444",
    fontSize: 18,
    fontWeight: "bold",
    padding: 4,
  },
  emptyText: {
    textAlign: "center",
    color: Colors.light.gray,
    marginTop: 20,
    fontSize: 14,
  },
  submitBtn: {
    backgroundColor: Colors.light.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  submitBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
