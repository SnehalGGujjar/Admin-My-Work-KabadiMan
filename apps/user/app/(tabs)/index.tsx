import { View, Text, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>KabadiMan</Text>
      <Text style={styles.subtitle}>Schedule your scrap pickup easily</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff"
  },
  title: {
    fontSize: 28,
    fontWeight: "bold"
  },
  subtitle: {
    fontSize: 16,
    marginTop: 10
  }
});