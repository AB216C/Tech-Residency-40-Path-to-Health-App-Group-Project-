import { StatusBar } from "expo-status-bar";
import { UserProvider } from "../contexts/UserContext";
import { Stack } from "expo-router";

export default function RootLayout() {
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
    </UserProvider>
  );
}