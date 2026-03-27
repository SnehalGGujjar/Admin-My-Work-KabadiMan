import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Colors } from "../../constants/theme";
import { fetchPrices, submitPriceUpdate } from "../../services/pricingService";

type PriceItem = {
  id: number;
  name: string;
  price_per_kg: number;
};

type Category = {
  category: string;
  category_id: number;
  items: PriceItem[];
};

export default function PricingScreen() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [editedPrices, setEditedPrices] = useState<Record<number, number>>({});
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadPrices();
  }, []);

  const loadPrices = async () => {
    try {
      const data = await fetchPrices();
      setCategories(data || []);
      // Initialize edited prices with current values
      const initial: Record<number, number> = {};
      (data || []).forEach((cat: Category) => {
        cat.items.forEach((item: PriceItem) => {
          initial[item.id] = item.price_per_kg;
        });
      });
      setEditedPrices(initial);
    } catch (error) {
      console.error("Failed to load prices:", error);
    } finally {
      setLoading(false);
    }
  };

  const updatePrice = (itemId: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    setEditedPrices((prev) => ({ ...prev, [itemId]: numValue }));
  };

  const hasChanges = (): boolean => {
    for (const cat of categories) {
      for (const item of cat.items) {
        if (editedPrices[item.id] !== item.price_per_kg) return true;
      }
    }
    return false;
  };

  const handleSubmit = async () => {
    if (!hasChanges()) {
      Alert.alert("No Changes", "No prices have been modified.");
      return;
    }

    setSubmitting(true);
    try {
      const updatedPrices: { id: number; name: string; price_per_kg: number }[] = [];

      for (const cat of categories) {
        for (const item of cat.items) {
          if (editedPrices[item.id] !== item.price_per_kg) {
            updatedPrices.push({
              id: item.id,
              name: item.name,
              price_per_kg: editedPrices[item.id],
            });
          }
        }
      }

      await submitPriceUpdate(updatedPrices);
      Alert.alert("Success", "Price update request submitted for admin approval.");
    } catch (error) {
      Alert.alert("Error", "Failed to submit price changes.");
    } finally {
      setSubmitting(false);
    }
  };

  const toggleCategory = (categoryName: string) => {
    setExpandedCategory((prev) =>
      prev === categoryName ? null : categoryName
    );
  };

  const getCategoryIcon = (name: string): string => {
    const map: Record<string, string> = {
      Paper: "📰",
      Plastic: "♻️",
      Metal: "🔩",
      Glass: "🍾",
      "E-waste": "💻",
      Cardboard: "📦",
      Rubber: "🛞",
      Textile: "👕",
    };
    return map[name] || "📦";
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView style={styles.container}>
        <Text style={styles.header}>Scrap Rates</Text>
        <Text style={styles.subheader}>
          Edit prices and submit for admin approval
        </Text>

        {categories.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>No pricing data available</Text>
            <Text style={styles.emptySubtext}>
              Contact admin to set up scrap categories
            </Text>
          </View>
        ) : (
          categories.map((cat) => (
            <View key={cat.category_id} style={styles.categoryCard}>
              {/* Category Header */}
              <TouchableOpacity
                style={styles.categoryHeader}
                onPress={() => toggleCategory(cat.category)}
              >
                <View style={styles.categoryLeft}>
                  <Text style={styles.categoryIcon}>
                    {getCategoryIcon(cat.category)}
                  </Text>
                  <Text style={styles.categoryName}>{cat.category}</Text>
                  <Text style={styles.itemCount}>
                    ({cat.items.length} items)
                  </Text>
                </View>
                <Text style={styles.expandIcon}>
                  {expandedCategory === cat.category ? "▼" : "▶"}
                </Text>
              </TouchableOpacity>

              {/* Items (expanded) */}
              {expandedCategory === cat.category &&
                cat.items.map((item) => (
                  <View key={item.id} style={styles.itemRow}>
                    <Text style={styles.itemName}>{item.name}</Text>

                    <View style={styles.priceInputContainer}>
                      <Text style={styles.rupeeSign}>₹</Text>
                      <TextInput
                        style={[
                          styles.priceInput,
                          editedPrices[item.id] !== item.price_per_kg &&
                            styles.priceInputModified,
                        ]}
                        keyboardType="numeric"
                        value={String(editedPrices[item.id] ?? item.price_per_kg)}
                        onChangeText={(val) => updatePrice(item.id, val)}
                      />
                      <Text style={styles.unitText}>/kg</Text>
                    </View>
                  </View>
                ))}
            </View>
          ))
        )}

        {/* Submit Button */}
        {categories.length > 0 && (
          <TouchableOpacity
            style={[
              styles.submitBtn,
              !hasChanges() && styles.submitBtnDisabled,
            ]}
            onPress={handleSubmit}
            disabled={submitting || !hasChanges()}
          >
            {submitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitBtnText}>
                📤 Submit Price Changes
              </Text>
            )}
          </TouchableOpacity>
        )}

        <View style={{ height: 30 }} />
      </ScrollView>
    </KeyboardAvoidingView>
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
    color: Colors.light.text,
  },
  subheader: {
    fontSize: 14,
    color: Colors.light.gray,
    marginBottom: 20,
    marginTop: 4,
  },

  // Category Card
  categoryCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 14,
    marginBottom: 12,
    overflow: "hidden",
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  categoryLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  categoryIcon: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "700",
  },
  itemCount: {
    fontSize: 13,
    color: Colors.light.gray,
  },
  expandIcon: {
    fontSize: 14,
    color: Colors.light.gray,
  },

  // Item Row
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  itemName: {
    fontSize: 15,
    fontWeight: "500",
    flex: 1,
  },
  priceInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 8,
  },
  rupeeSign: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.primary,
    marginRight: 2,
  },
  priceInput: {
    fontSize: 16,
    fontWeight: "600",
    paddingVertical: 8,
    paddingHorizontal: 4,
    minWidth: 50,
    textAlign: "center",
  },
  priceInputModified: {
    color: Colors.light.primary,
    backgroundColor: "#ECFDF5",
  },
  unitText: {
    fontSize: 13,
    color: Colors.light.gray,
    marginLeft: 2,
  },

  // Submit
  submitBtn: {
    backgroundColor: Colors.light.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  submitBtnDisabled: {
    opacity: 0.5,
  },
  submitBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  // Empty
  emptyCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 14,
    padding: 30,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.gray,
  },
  emptySubtext: {
    fontSize: 13,
    color: "#9CA3AF",
    marginTop: 4,
  },
});
