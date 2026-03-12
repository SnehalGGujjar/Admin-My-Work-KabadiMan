import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from "react-native";
import { Colors } from "../constants/theme";

const categories = [
  { name: "Newspaper", customerRate: 8, partnerRate: 10 },
  { name: "Cardboard", customerRate: 8, partnerRate: 10 },
  { name: "Plastic", customerRate: 12, partnerRate: 14 },
];

export default function CollectionScreen() {
  const [selected, setSelected] = useState(categories[0]);
  const [weight, setWeight] = useState("");
  const [items, setItems] = useState<any[]>([]);

  const addItem = () => {
    if (!weight) return;
    setItems([...items, { ...selected, weight: Number(weight) }]);
    setWeight("");
  };

  const customerTotal = items.reduce(
    (sum, i) => sum + i.weight * i.customerRate,
    0
  );

  const partnerTotal = items.reduce(
    (sum, i) => sum + i.weight * i.partnerRate,
    0
  );

  const commission = partnerTotal - customerTotal;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Scrap Item</Text>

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
            <Text>{c.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Weight Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter weight"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
      />

      <TouchableOpacity style={styles.addBtn} onPress={addItem}>
        <Text style={{ color: "#fff" }}>+ Add</Text>
      </TouchableOpacity>

      {/* Added Items */}
      <FlatList
        data={items}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <Text style={{ fontWeight: "600" }}>{item.name}</Text>
            <Text>{item.weight} kg</Text>
          </View>
        )}
      />

      {/* Summary */}
      {items.length > 0 && (
        <View style={styles.summary}>
          <Text>Customer Total: ₹{customerTotal}</Text>
          <Text>Partner Total: ₹{partnerTotal}</Text>
          <Text>Commission: ₹{commission}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: Colors.light.background },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  row: { flexDirection: "row", marginBottom: 12 },
  categoryBtn: {
    padding: 10,
    backgroundColor: "#eee",
    borderRadius: 8,
    marginRight: 8,
  },
  activeCategory: { backgroundColor: Colors.light.primary },
  input: {
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  addBtn: {
    backgroundColor: Colors.light.primary,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 16,
  },
  itemCard: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  summary: {
    marginTop: 12,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
  },
});
