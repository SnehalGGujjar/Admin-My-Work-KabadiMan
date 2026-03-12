import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { Colors } from "../../constants/theme";
import { useRouter } from "expo-router";

type Status =
  | "assigned"
  | "on_the_way"
  | "arrived"
  | "collection"
  | "invoice"
  | "completed"
  | "cancelled";

type Order = {
  id: string;
  name: string;
  location: string;
  time: string;
  status: Status;
};

export default function OrdersScreen() {
  const router = useRouter();

  const [orders] = useState<Order[]>([
    {
      id: "ORD001",
      name: "Amit Shah",
      location: "Andheri West",
      time: "16 Feb • 10:00 AM - 12:00 PM",
      status: "assigned",
    },
    {
      id: "ORD000",
      name: "Ramesh Kumar",
      location: "Bandra",
      time: "14 Feb • 2:00 PM",
      status: "completed",
    },
  ]);

  const [tab, setTab] = useState<"active" | "done" | "cancelled">("active");

  // ✅ safer filtering
  const filteredOrders = orders.filter((o) => {
    if (tab === "active") {
      return !["completed", "cancelled"].includes(o.status);
    }
    if (tab === "done") return o.status === "completed";
    if (tab === "cancelled") return o.status === "cancelled";
    return false;
  });

  const renderOrder = ({ item }: { item: Order }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/order-details",
          params: { id: item.id, status: item.status },
        })
      }
    >
      <View style={styles.rowBetween}>
        <Text style={styles.orderId}>{item.id}</Text>

        <View style={[styles.badge, getStatusStyle(item.status)]}>
          <Text style={styles.badgeText}>{formatStatus(item.status)}</Text>
        </View>
      </View>

      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.location}>📍 {item.location}</Text>
      <Text style={styles.time}>🕒 {item.time}</Text>
    </TouchableOpacity>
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
              {t.charAt(0).toUpperCase() + t.slice(1)} (
              {orders.filter((o) =>
                t === "active"
                  ? !["completed", "cancelled"].includes(o.status)
                  : t === "done"
                  ? o.status === "completed"
                  : o.status === "cancelled"
              ).length}
              )
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrder}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={styles.empty}>No orders</Text>}
      />
    </View>
  );
}

const getStatusStyle = (status: Status) => {
  const map: Record<Status, any> = {
    assigned: styles.assigned,
    on_the_way: styles.on_the_way,
    arrived: styles.arrived,
    collection: styles.collection,
    invoice: styles.invoice,
    completed: styles.completed,
    cancelled: styles.cancelled,
  };
  return map[status];
};

const formatStatus = (status: string) =>
  status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },

  tabs: {
    flexDirection: "row",
    backgroundColor: Colors.light.card,
    margin: 16,
    borderRadius: 12,
    overflow: "hidden",
  },

  tab: { flex: 1, paddingVertical: 10, alignItems: "center" },
  activeTab: { backgroundColor: Colors.light.primary },

  tabText: { color: Colors.light.gray, fontWeight: "600" },
  activeTabText: { color: "#fff" },

  card: {
    backgroundColor: Colors.light.card,
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },

  rowBetween: { flexDirection: "row", justifyContent: "space-between" },
  orderId: { fontWeight: "700", fontSize: 16 },
  name: { marginTop: 6, fontWeight: "600" },
  location: { marginTop: 4, color: Colors.light.gray },
  time: { marginTop: 2, color: Colors.light.gray },

  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  assigned: { backgroundColor: "#F59E0B" },
  on_the_way: { backgroundColor: "#3B82F6" },
  arrived: { backgroundColor: "#6366F1" },
  collection: { backgroundColor: "#8B5CF6" },
  invoice: { backgroundColor: "#10B981" },
  completed: { backgroundColor: "#059669" },
  cancelled: { backgroundColor: "#EF4444" },

  badgeText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  empty: { textAlign: "center", marginTop: 40, color: Colors.light.gray },
});
