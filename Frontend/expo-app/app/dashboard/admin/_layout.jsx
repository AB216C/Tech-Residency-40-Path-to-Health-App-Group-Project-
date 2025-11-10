import { Stack } from "expo-router";

export default function AdminLayout() {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="users/index" options={{ title: "Manage Users" }} />
      <Stack.Screen name="users/CreateUserPage" options={{ title: "Create User" }} />
      <Stack.Screen name="users/EditUserPage" options={{ title: "Edit User" }} />
      <Stack.Screen name="users/UserDetailPage" options={{ title: "User Details" }} />
    </Stack>
  );
}