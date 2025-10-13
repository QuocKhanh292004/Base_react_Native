import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import Home from "../screens/home/Home";
import MailBox from "../screens/mailbox/Mailbox";
import Profile from "../screens/profile/Profile";
import Shop from "../screens/shop/Shop";
import UpLoad from "../screens/upload/UpLoad";

const Tap: any = createBottomTabNavigator();
function BottomTabs() {
  return (
    <NavigationContainer>
      <Tap.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#fff",
            height: 60,
          },
          tabBarActiveTintColor: "# FFFAF0",
          tabBarInactiveTintColor: "#a0a0a0",
          tabBarIcon: ({ color, size, focused }) => {
            let iconName;
            let iconColor = color;
            let iconSize = size;
            if (route.name === "Home") {
              iconName = focused ? "home" : "home-outline";
            } else if (route.name === "Shop") {
              iconName = focused ? "bag" : "bag-outline";
            } else if (route.name === "Upload") {
              iconName = "add-circle";
              iconSize = 50;
              iconColor = "#fff";
            } else if (route.name === "Mailbox") {
              iconName = focused ? "chatbubble" : "chatbubble-outline";
            } else if (route.name === "Profile") {
              iconName = focused ? "person" : "person-outline";
            }
            return (
              <Ionicons
                name={iconName as any}
                size={iconSize}
                color={iconColor}
              />
            );
          },
        })}
      >
        <Tap.Screen name="Home" component={Home}></Tap.Screen>
        <Tap.Screen name="Shop" component={Shop}></Tap.Screen>
        <Tap.Screen name="UpLoad" component={UpLoad}></Tap.Screen>
        <Tap.Screen name="Mailbox" component={MailBox}></Tap.Screen>
        <Tap.Screen name="Profile" component={Profile}></Tap.Screen>
      </Tap.Navigator>
    </NavigationContainer>
  );
}
export default BottomTabs;
