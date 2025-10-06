import { Button, StyleSheet, Text, View } from "react-native";
import BottomTabs from "./app/navigation/BottomTabs";
export default function App() {
  return (
    <View style={styles.container}>
      <BottomTabs></BottomTabs>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
