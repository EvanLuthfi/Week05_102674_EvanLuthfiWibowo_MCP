import { View, Text } from "react-native";
import { RouteProp } from "@react-navigation/native";

type RootStackParamList = {
  Profile: { user: any };
};

type Props = {
  route: RouteProp<RootStackParamList, "Profile">;
};

export default function Profile({ route }: Props) {
  const { user } = route.params;

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Profile Page</Text>
      <Text>Name: {user.name}</Text>
      <Text>Email: {user.email}</Text>
      <Text>Age: {user.age}</Text>
    </View>
  );
}