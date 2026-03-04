import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type RootStackParamList = {
  Profile: { user: any };
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Profile">;
};

const users = [
  { id: "1", name: "Evan", email: "evan@gmail.com", age: 21 },
  { id: "2", name: "Budi", email: "budi@gmail.com", age: 22 },
  { id: "3", name: "Siti", email: "siti@gmail.com", age: 20 },
];

export default function UserList({ navigation }: Props) {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Profile", { user: item })}
            style={{
              padding: 15,
              borderWidth: 1,
              marginBottom: 10,
              borderRadius: 10,
            }}
          >
            <Text>Name: {item.name}</Text>
            <Text>Email: {item.email}</Text>
            <Text>Age: {item.age}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}