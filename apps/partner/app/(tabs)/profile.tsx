import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Colors } from "../../constants/theme";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function ProfileScreen() {
  const partner = {
    name: "Rajesh Kumar",
    phone: "+91 9876543210",
    status: "Approved",
  };

  return (
    <View style={styles.container}>
      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>RK</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{partner.name}</Text>
          <Text style={styles.phone}>{partner.phone}</Text>
          <Text style={styles.status}>{partner.status}</Text>
        </View>
      </View>

      {/* Details List */}
      <View style={styles.card}>
        <Row
          icon="person-outline"
          title="Personal Details"
          subtitle="Rajesh Kumar"
        />
        <Divider />
        <Row
          icon="car-outline"
          title="Vehicle Details"
          subtitle="MH12AB1234"
        />
        <Divider />
        <Row
          icon="location-outline"
          title="Godown Details"
          subtitle="123, Industrial Area, Mumbai"
        />
        <Divider />
        <Row
          icon="document-text-outline"
          title="Documents"
          subtitle="Aadhaar, PAN, License"
        />
      </View>

      {/* Verification Documents */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Verification Documents</Text>

        <View style={styles.docRow}>
          <DocCard title="Aadhaar" value="1234-5678-9012" />
          <DocCard title="PAN" value="ABXXXXX4F" />
        </View>
      </View>

      {/* Help & Support */}
      <View style={styles.card}>
        <Row icon="help-circle-outline" title="Help & Support" />
      </View>
    </View>
  );
}

/* ---------- Components ---------- */

function Row({ icon, title, subtitle }: any) {
  return (
    <TouchableOpacity style={styles.row}>
      <Ionicons name={icon} size={22} color="#555" />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={20} color="#999" />
    </TouchableOpacity>
  );
}

function DocCard({ title, value }: any) {
  return (
    <View style={styles.docCard}>
      <MaterialIcons name="credit-card" size={22} color="#666" />
      <Text style={styles.docTitle}>{title}</Text>
      <Text style={styles.docValue}>{value}</Text>
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    padding: 16,
  },

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.card,
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.light.primary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  avatarText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
  },

  phone: {
    color: Colors.light.gray,
  },

  status: {
    color: Colors.light.primary,
    fontWeight: "600",
    marginTop: 2,
  },

  card: {
    backgroundColor: Colors.light.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },

  sectionTitle: {
    fontWeight: "bold",
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },

  rowTitle: {
    fontWeight: "600",
  },

  rowSubtitle: {
    color: Colors.light.gray,
    fontSize: 12,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.light.border,
    marginVertical: 6,
  },

  docRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  docCard: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 12,
    borderRadius: 10,
    marginRight: 8,
  },

  docTitle: {
    fontWeight: "600",
    marginTop: 6,
  },

  docValue: {
    color: Colors.light.gray,
    fontSize: 12,
  },
});
