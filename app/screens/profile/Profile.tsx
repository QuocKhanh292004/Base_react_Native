import { View, Text } from "react-native";
import useBearStore from "../../store/useBearStore";
import { Button } from "react-native";
function Profile() {
  const { bears, increase, decrease } = useBearStore();
  return (
    <View>
      <Text> Số con gấu: {bears}</Text>
      <Button title="Tăng" onPress={increase} />
      <Button title="Giảm" onPress={decrease} />
    </View>
  );
}
export default Profile;
