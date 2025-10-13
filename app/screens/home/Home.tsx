import * as React from "react";
import { View, StyleSheet } from "react-native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { Ionicons } from "@expo/vector-icons";
// các trang con
import Explore from "../../pages/Explore";
import Promotions from "../../pages/Promotions";
import Following from "../../pages/Following";
import Favorites from "../../pages/Favorites";
import Search from "../../pages/Search";

const Tab: any = createMaterialTopTabNavigator();
export default function Home() {
  return (
    <View style={styles.container}>
      <Tab.Navigator
        initialRouteName="Đề xuất"
        screenOptions={{
          tabBarStyle: styles.tabBar,
          tabBarIndicatorStyle: styles.indicator,
          tabBarLabelStyle: styles.label,
          tabBarActiveTintColor: "#000",
          tabBarInactiveTintColor: "#888",
          swipeEnabled: true, // cho phép vuốt giữa các tab
        }}
      >
        <Tab.Screen name="Khám Phá" component={Explore} />
        <Tab.Screen name="Bạn Bè" component={Promotions} />
        <Tab.Screen name="Đã follow" component={Following} />
        <Tab.Screen name="Đề xuất" component={Favorites} />
        <Tab.Screen name="Tìm Kiếm" component={Search} />
      </Tab.Navigator>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  tabBar: {
    backgroundColor: "transparent",
    elevation: 0,
    shadowOpacity: 0,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    textTransform: "none",
    width: 100,
    textAlign: "center",
  },
  indicator: {
    backgroundColor: "#000",
    height: 2,
    width: 25,
    marginLeft: 15,
  },
});
