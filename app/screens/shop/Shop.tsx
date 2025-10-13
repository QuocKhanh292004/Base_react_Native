import { View, Text } from "react-native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
const TopTab = createMaterialTopTabNavigator();

function Posts() {
  return <View> Posyy</View>;
}
function Reels() {
  return <View> Reels</View>;
}

function Shop() {
  return (
    <TopTab.Navigator>
      <TopTab.Screen name="Posts" component={Posts} />
      <TopTab.Screen name="Reels" component={Reels} />
    </TopTab.Navigator>
  );
}
export default Shop;
