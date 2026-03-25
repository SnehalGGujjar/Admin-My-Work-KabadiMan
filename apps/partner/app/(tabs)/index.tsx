// import { View, Text, StyleSheet, Switch, ScrollView } from "react-native";
// import { Colors } from "../../constants/theme";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { useEffect, useState } from "react";
// import { Button } from "react-native";
// import { partnerService } from "../../services/partnerService";

// export default function HomeScreen() {
//   const isOnline = true;
//   const [orders, setOrders] = useState([]);
  

//   useEffect(() => {
//     const fetchOrders = async () => {
//       const data = await partnerService.getOrders();
//       setOrders(data);
//     };

//     fetchOrders();
//   }, []);

// const handleAccept = async (orderId: number) => {
//   await partnerService.acceptOrder(orderId);
//   alert("Order Accepted");
  
//   // refresh list
//   const data = await partnerService.getOrders();
//   setOrders(data);
// };
//   return (
//     <ScrollView style={styles.container}>
//       {/* Welcome */}
//       <Text style={styles.welcome}>Welcome back,</Text>
//       <Text style={styles.name}>Rajesh Kumar</Text>

//       {/* Online Card */}
//       <View style={styles.card}>
//         <View>
//           <Text style={styles.cardTitle}>You're Online</Text>
//           <Text style={styles.cardSubtitle}>Ready to receive orders</Text>
//         </View>
//         <Switch value={isOnline} />
//       </View>

//       {/* Wallet Card */}
//       <View style={styles.walletCard}>
//         <Text style={styles.walletTitle}>Wallet Balance</Text>
//         <Text style={styles.walletAmount}>₹2,500</Text>
//       </View>

//       {/* Active Order */}
//       <View style={styles.orderCard}>
//         <Text style={styles.badge}>Active Order</Text>
//         <Text style={styles.orderId}>ORD001</Text>
//         <Text style={styles.orderLocation}>📍 Andheri West</Text>
//         <Text style={styles.orderTime}>10:00 AM - 12:00 PM</Text>
//       </View>
     
//      {/* 🔥 AVAILABLE ORDERS */}
// <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
//   Available Orders
// </Text>

// {orders.length === 0 ? (
//   <Text>No orders available</Text>
// ) : (
//   orders.map((order: any) => (
//     <View key={order.order_id} style={styles.orderCard}>
      
//       <Text style={styles.orderId}>Order #{order.order_id}</Text>
//       <Text>👤 {order.customer_name}</Text>
//       <Text>♻️ {order.scrap_types?.join(", ")}</Text>
//       <Text>📅 {order.pickup_date}</Text>
//       <Text>⏰ {order.time_slot}</Text>

//       <Button
//         title="Accept Order"
//         onPress={() => handleAccept(order.order_id)}
//       />

//     </View>
//   ))
// )}
     
//       {/* Stats */}
//       <View style={styles.statsContainer}>
//         <View style={styles.statBox}>
//           <Text style={styles.statNumber}>1</Text>
//           <Text style={styles.statLabel}>Today's Orders</Text>
//         </View>
//         <View style={styles.statBox}>
//           <Text style={styles.statNumber}>0</Text>
//           <Text style={styles.statLabel}>Upcoming</Text>
//         </View>
//         <View style={styles.statBox}>
//           <Text style={styles.statNumber}>1</Text>
//           <Text style={styles.statLabel}>Completed</Text>
//         </View>
//         <View style={styles.statBox}>
//           <Text style={styles.statNumber}>0</Text>
//           <Text style={styles.statLabel}>Cancelled</Text>
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: Colors.light.background,
//     flex: 1,
//     padding: 16,
//   },

//   welcome: {
//     color: Colors.light.gray,
//     fontSize: 14,
//   },

//   name: {
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 16,
//   },

//   card: {
//     backgroundColor: Colors.light.card,
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 16,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },

//   cardTitle: {
//     fontSize: 16,
//     fontWeight: "600",
//   },

//   cardSubtitle: {
//     color: Colors.light.gray,
//   },

//   walletCard: {
//     backgroundColor: Colors.light.primary,
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 16,
//   },

//   walletTitle: {
//     color: "#fff",
//     fontSize: 14,
//   },

//   walletAmount: {
//     color: "#fff",
//     fontSize: 28,
//     fontWeight: "bold",
//   },

//   orderCard: {
//     backgroundColor: Colors.light.card,
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 16,
//     borderWidth: 2,
//     borderColor: "#FFA500",
//   },

//   badge: {
//     color: "#fff",
//     backgroundColor: "#FF6B00",
//     alignSelf: "flex-start",
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 6,
//     marginBottom: 8,
//   },

//   orderId: {
//     fontWeight: "bold",
//     fontSize: 16,
//   },

//   orderLocation: {
//     color: Colors.light.gray,
//   },

//   orderTime: {
//     color: Colors.light.gray,
//   },

//   statsContainer: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },

//   statBox: {
//     backgroundColor: Colors.light.card,
//     width: "48%",
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 12,
//     alignItems: "center",
//   },

//   statNumber: {
//     fontSize: 22,
//     fontWeight: "bold",
//   },

//   statLabel: {
//     color: Colors.light.gray,
//   },
// });
import { View, Text, StyleSheet, Switch, ScrollView, Button } from "react-native";
import { Colors } from "../../constants/theme";
import { useEffect, useState } from "react";
import { partnerService } from "../../services/partnerService";

export default function HomeScreen() {
  const isOnline = true;

  // ✅ STATES
  const [orders, setOrders] = useState<any[]>([]);
  const [myOrders, setMyOrders] = useState<any[]>([]);

  // ✅ LOAD FUNCTIONS
  const loadOrders = async () => {
    const data = await partnerService.getOrders();
    console.log("ORDERS FROM API:", data);
    setOrders(data || []);
  };

  const loadMyOrders = async () => {
    const data = await partnerService.getMyOrders(1); // temporary partner id
    setMyOrders(data || []);
  };

  // ✅ ONLY ONE useEffect
  useEffect(() => {
    loadOrders();
    loadMyOrders();
  }, []);

  // ✅ ACCEPT HANDLER
  const handleAccept = async (orderId: number) => {
    await partnerService.acceptOrder(orderId);
    alert("Order Accepted");

    // refresh both lists
    loadOrders();
    loadMyOrders();
  };

  const sortedAvailable = [...orders].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  const activeMyOrders = [...myOrders]
      .filter(order => ["assigned", "on_the_way", "arrived", "collecting"].includes(order.status))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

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

      <Button title="Refresh Orders" onPress={loadOrders} />

      {/* 🔥 AVAILABLE ORDERS */}
      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        Available Orders
      </Text>

      {sortedAvailable.length === 0 ? (
        <Text>No orders available</Text>
      ) : (
        sortedAvailable.map((order, index) => (
          <View key={order.order_id} style={styles.orderCard}>
            <Text style={styles.orderId}>
              Order #{String(order.order_id).slice(-4)}
              {index === 0 && <Text style={styles.badgeNew}> NEW</Text>}
            </Text>
            <Text>⏳ {new Date(order.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</Text>
            <Text>👤 {order.customer_name}</Text>
            <Text>♻️ {order.scrap_types?.join(", ") || "Mixed Scrap"}</Text>
            <Text>📅 {order.pickup_date}</Text>
            <Text>⏰ {order.time_slot || "Not scheduled"}</Text>

            <Button
              title="Accept Order"
              onPress={() => handleAccept(order.order_id)}
            />
          </View>
        ))
      )}

      {/* 🔥 MY ORDERS */}
      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20, marginBottom: 10 }}>
        My Orders
      </Text>

      {activeMyOrders.length === 0 ? (
        <Text>No assigned orders</Text>
      ) : (
        activeMyOrders.map((order, index) => (
          <View key={order.order_id} style={styles.orderCard}>
            <Text style={styles.orderId}>
              Order #{String(order.order_id).slice(-4)}
              {index === 0 && <Text style={styles.badgeNew}> NEW</Text>}
            </Text>
            <Text>⏳ {new Date(order.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</Text>
            <Text>👤 {order.customer_name}</Text>
            <Text>♻️ {order.scrap_types?.join(", ") || "Mixed Scrap"}</Text>
            <Text>📅 {order.pickup_date}</Text>
            <Text>⏰ {order.time_slot || "Not scheduled"}</Text>
            <Text style={styles.badgeStatus}>Status: {order.status}</Text>
          </View>
        ))
      )}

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
  orderId: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 6,
  },
  badgeNew: {
    color: "#fff",
    backgroundColor: "green",
    fontSize: 12,
    paddingHorizontal: 6,
    borderRadius: 4,
    overflow: "hidden",
  },
  badgeStatus: {
    color: "#fff",
    backgroundColor: Colors.light.primary || "#FF6B00",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 8,
    fontWeight: 'bold',
    overflow: "hidden",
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