import { View, Text } from "react-native";
import { router } from "expo-router";

export default function Screen() {
  const handleSubmit = () => {
    router.replace("/(tabs)");
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Screen</Text>
    </View>
  );
}
