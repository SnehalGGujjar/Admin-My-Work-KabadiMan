import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { Colors } from "../../constants/theme";

const ordersData = {
  active: [
    {
      id: "ORD001",
      name: "Amit Shah",
      location: "Andheri West",
      time: "16 Feb • 10:00 AM - 12:00 PM",
      status: "assigned",
    },
  ],
  done: [
    {
      id: "ORD000",
      name: "Ramesh Kumar",
      location: "Bandra",
      time: "14 Feb • 2:00 PM",
      status: "completed",
    },
  ],
  cancelled: [],
};

export default function OrdersScreen() {
  const [tab, setTab] = useState<"active" | "done" | "cancelled">("active");

  const renderOrder = ({ item }: any) => (
    <View style={styles.card}>
      <View style={styles.rowBetween}>
        <Text style={styles.orderId}>{item.id}</Text>
        <View style={[styles.badge, styles[item.status]]}>
          <Text style={styles.badgeText}>{item.status}</Text>
        </View>
      </View>

      <Text style={styles.name}>{item.name}</Text>

      <Text style={styles.location}>📍 {item.location}</Text>
      <Text style={styles.time}>🕒 {item.time}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabs}>
        {["active", "done", "cancelled"].map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, tab === t && styles.activeTab]}
            onPress={() => setTab(t as any)}
          >
            <Text style={[styles.tabText, tab === t && styles.activeTabText]}>
              {t.charAt(0).toUpperCase() + t.slice(1)} ({ordersData[t as keyof typeof ordersData].length})
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Orders List */}
      <FlatList
        data={ordersData[tab]}
        keyExtractor={(item) => item.id}
        renderItem={renderOrder}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={styles.empty}>No orders</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },

  tabs: {
    flexDirection: "row",
    backgroundColor: Colors.light.card,
    margin: 16,
    borderRadius: 12,
    overflow: "hidden",
  },

  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
  },

  activeTab: {
    backgroundColor: Colors.light.primary,
  },

  tabText: {
    color: Colors.light.gray,
    fontWeight: "600",
  },

  activeTabText: {
    color: "#fff",
  },

  card: {
    backgroundColor: Colors.light.card,
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  orderId: {
    fontWeight: "700",
    fontSize: 16,
  },

  name: {
    marginTop: 6,
    fontWeight: "600",
  },

  location: {
    marginTop: 4,
    color: Colors.light.gray,
  },

  time: {
    marginTop: 2,
    color: Colors.light.gray,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  assigned: {
    backgroundColor: "#F59E0B",
  },

  completed: {
    backgroundColor: "#10B981",
  },

  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },

  empty: {
    textAlign: "center",
    marginTop: 40,
    color: Colors.light.gray,
  },
});
