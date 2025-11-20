import { StatusBar } from "expo-status-bar";
import { UserProvider } from "../contexts/UserContext";
import { Stack } from "expo-router";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View, Text, TouchableOpacity } from "react-native";
import FontAwesome from '@expo/vector-icons/FontAwesome';

const toastConfig = {
  success: ({ text1, text2, onPress }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={{
      backgroundColor: "#4CAF50",
      padding: 12,
      borderRadius: 10,
      width: "80%",
      flexDirection: 'row',
    }}>
      <FontAwesome name="check-square-o" size={36} color="#ffffffff" style={{alignSelf: 'center', paddingRight: 10}}/>
      <View style={{flexDirection: 'column', flexShrink: 1}}>
        <Text style={{
          color: "#fff",
          fontSize: 20,
          fontWeight: "bold",
          flexWrap: "wrap",
          flexShrink: 1
        }}>
          {text1}
        </Text>

        {text2 && (
          <Text style={{
            color: "#fff",
            fontSize: 16,
            flexWrap: "wrap",
            flexShrink: 1
          }}>
            {text2}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  ),
};
import "../i18n";

// const RootLayout = () => {
//     return (
//         <UserProvider>
//             <StatusBar value="auto"/>
//             <Stack>
//                 <Stack.Screen name="(auth)" options={{ headerShown: false }}/>
//                 <Stack.Screen name="dashboard" options={{ headerShown: false }}/>
//                 <Stack.Screen name="index" options={{ headerShown: false }} />
//             </Stack>
//         </UserProvider>
//     )
// }

// export default RootLayout;


export default function RootLayout() {
  const inset = useSafeAreaInsets();

  return (
    <UserProvider>
      <StatusBar style="auto" />
      <Stack>
        {/* Auth screens (login/signup) */}
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />

        {/* Dashboard (tabs layout) */}
        <Stack.Screen name="dashboard" options={{ headerShown: false }} />

        {/* Manage Users screens */}
        <Stack.Screen
          name="ManageUsers/index"
          options={{ title: "Manage Users" }}
        />
        <Stack.Screen
          name="ManageUsers/CreateUserPage"
          options={{ title: "Create User" }}
        />
        <Stack.Screen
          name="ManageUsers/EditUserPage"
          options={{ title: "Edit User" }}
        />
        <Stack.Screen
          name="ManageUsers/UserDetailsPage"
          options={{ title: "User Details" }}
        />

        {/* Default landing (root) */}
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>

      <Toast 
        config={toastConfig}
        topOffset={inset.top * 1.1}
      />
    </UserProvider>
  );
}