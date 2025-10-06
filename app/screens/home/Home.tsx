import * as React from "react";
import { View, Text, useWindowDimensions, StyleSheet } from "react-native";
import { TabView, SceneMap, TabBar } from "react-native-tab-view";

// Mỗi tab là 1 component riêng
const Drinks = () => (
  <View style={styles.tabContent}>
    <Text>Danh sách đồ uống</Text>
  </View>
);

const Promotions = () => (
  <View style={styles.tabContent}>
    <Text>Khuyến mãi hôm nay</Text>
  </View>
);

const Favorites = () => (
  <View style={styles.tabContent}>
    <Text>Yêu thích của bạn</Text>
  </View>
);

export default function Home() {
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);

  const [routes] = React.useState([
    { key: "drinks", title: "Đồ uống" },
    { key: "promotions", title: "Khuyến mãi" },
    { key: "favorites", title: "Yêu thích" },
  ]);

  const renderScene = SceneMap({
    drinks: Drinks,
    promotions: Promotions,
    favorites: Favorites,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome to the Home Screen</Text>

      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: layout.width }}
        renderTabBar={(props) => (
          <TabBar
            {...props}
            style={styles.tabBar}
            indicatorStyle={styles.indicator}
            activeColor="#000"
            inactiveColor="#888"
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    margin: 15,
    textAlign: "center",
  },
  tabBar: {
    backgroundColor: "#fff",
    elevation: 0,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  indicator: {
    backgroundColor: "#000",
    height: 2,
  },
  tabContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
