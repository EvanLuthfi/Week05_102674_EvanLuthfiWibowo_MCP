import { View, Text, Button } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type RootStackParamList = {
  Home: undefined;
  Email: undefined;
  UserList: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
};

export default function Home({ navigation }: Props) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Home Page</Text>

      <Button
        title="Go to Email Page"
        onPress={() => navigation.navigate("Email")}
      />

      <Button
        title="Go to User List Page"
        onPress={() => navigation.navigate("UserList")}
      />
    </View>
  );
}