import { StatusBar } from "expo-status-bar";
import { UserProvider } from "../contexts/UserContext";
import { Stack } from "expo-router";

const RootLayout = () => {
    return (
        <UserProvider>
            <StatusBar value="auto"/>
            <Stack>
                <Stack.Screen name="(auth)" options={{ headerShown: false }}/>
                <Stack.Screen name="(input)" options={{ headerShown: false }}/>
                <Stack.Screen name="dashboard" options={{ headerShown: false }}/>
                <Stack.Screen name="index" options={{ headerShown: false }} />
            </Stack>
        </UserProvider>
    )
}

export default RootLayout;