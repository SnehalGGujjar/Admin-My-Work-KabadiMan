import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Colors } from "../../constants/theme";

const transactions = [
  {
    id: "1",
    title: "Manual top-up",
    date: "14 Feb, 04:09 PM",
    amount: "+₹3000",
    type: "credit",
  },
  {
    id: "2",
    title: "Commission for order ORD001",
    date: "15 Feb, 04:09 PM",
    amount: "-₹62",
    type: "debit",
  },
  {
    id: "3",
    title: "Commission deductions",
    date: "16 Feb, 04:09 AM",
    amount: "-₹438",
    type: "debit",
  },
];

export default function WalletScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Balance Card */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Available Balance</Text>
        <Text style={styles.balanceAmount}>₹2,500</Text>

        <TouchableOpacity style={styles.topupButton}>
          <Text style={styles.topupText}>+ Top Up Wallet</Text>
        </TouchableOpacity>
      </View>

      {/* Info Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          💡 Commission is automatically deducted after each completed order.
          Keep sufficient balance to avoid service interruption.
        </Text>
      </View>

      {/* Transactions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>

        {transactions.map((item) => (
          <View key={item.id} style={styles.transactionRow}>
            <View>
              <Text style={styles.transactionTitle}>{item.title}</Text>
              <Text style={styles.transactionDate}>{item.date}</Text>
            </View>

            <Text
              style={[
                styles.amount,
                item.type === "credit" ? styles.credit : styles.debit,
              ]}
            >
              {item.amount}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    padding: 16,
  },

  balanceCard: {
    backgroundColor: Colors.light.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },

  balanceLabel: {
    color: "#fff",
    opacity: 0.9,
  },

  balanceAmount: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 10,
  },

  topupButton: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  topupText: {
    color: Colors.light.primary,
    fontWeight: "600",
  },

  infoCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.light.border,
    marginBottom: 16,
  },

  infoText: {
    color: Colors.light.gray,
    lineHeight: 18,
  },

  section: {
    backgroundColor: Colors.light.card,
    borderRadius: 14,
    padding: 16,
  },

  sectionTitle: {
    fontWeight: "700",
    marginBottom: 12,
  },

  transactionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  transactionTitle: {
    fontWeight: "600",
  },

  transactionDate: {
    color: Colors.light.gray,
    fontSize: 12,
    marginTop: 2,
  },

  amount: {
    fontWeight: "700",
    fontSize: 14,
  },

  credit: {
    color: "#16A34A",
  },

  debit: {
    color: "#DC2626",
  },
});
