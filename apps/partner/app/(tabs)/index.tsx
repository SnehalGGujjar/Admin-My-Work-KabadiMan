import { View, Text, StyleSheet, Switch, ScrollView } from "react-native";
import { Colors } from "../../constants/theme";
import { SafeAreaView } from "react-native-safe-area-context";


export default function HomeScreen() {
  const isOnline = true;

  return (
    <ScrollView style={styles.container}>
      {/* Welcome */}
      <Text style={styles.welcome}>Welcome back,</Text>
      <Text style={styles.name}>Rajesh Kumar</Text>

      {/* Online Card */}
      <View style={styles.card}>
        <View>
          <Text style={styles.cardTitle}>You're Online</Text>
          <Text style={styles.cardSubtitle}>Ready to receive orders</Text>
        </View>
        <Switch value={isOnline} />
      </View>

      {/* Wallet Card */}
      <View style={styles.walletCard}>
        <Text style={styles.walletTitle}>Wallet Balance</Text>
        <Text style={styles.walletAmount}>₹2,500</Text>
      </View>

      {/* Active Order */}
      <View style={styles.orderCard}>
        <Text style={styles.badge}>Active Order</Text>
        <Text style={styles.orderId}>ORD001</Text>
        <Text style={styles.orderLocation}>📍 Andheri West</Text>
        <Text style={styles.orderTime}>10:00 AM - 12:00 PM</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>1</Text>
          <Text style={styles.statLabel}>Today's Orders</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Upcoming</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>1</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Cancelled</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light.background,
    flex: 1,
    padding: 16,
  },

  welcome: {
    color: Colors.light.gray,
    fontSize: 14,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },

  card: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  cardSubtitle: {
    color: Colors.light.gray,
  },

  walletCard: {
    backgroundColor: Colors.light.primary,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },

  walletTitle: {
    color: "#fff",
    fontSize: 14,
  },

  walletAmount: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },

  orderCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#FFA500",
  },

  badge: {
    color: "#fff",
    backgroundColor: "#FF6B00",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },

  orderId: {
    fontWeight: "bold",
    fontSize: 16,
  },

  orderLocation: {
    color: Colors.light.gray,
  },

  orderTime: {
    color: Colors.light.gray,
  },

  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  statBox: {
    backgroundColor: Colors.light.card,
    width: "48%",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: "center",
  },

  statNumber: {
    fontSize: 22,
    fontWeight: "bold",
  },

  statLabel: {
    color: Colors.light.gray,
  },
});
