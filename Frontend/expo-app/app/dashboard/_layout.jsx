import { Tabs } from "expo-router";
import UserOnly from "../../components/auth/UserOnly";
import { Ionicons } from "@expo/vector-icons";

const DashboardLayout = () => {
    return (
        <UserOnly>            
            <Tabs screenOptions={{
                headerShown: true,
                tabBarStyle: { backgroundColor: "white", paddingTop: 10, height: 90 },
                tabBarActiveTintColor: "black",
                tabBarInactiveTintColor: "grey",
            }}>
                <Tabs.Screen 
                    name='NewEntry'
                    options={{ title: "New Entry", headerShown: false, tabBarIcon: ({ focused }) => (
                    <Ionicons 
                        size={30} 
                        name={focused ? 'create': 'create-outline'} 
                        color={focused ? "black" : "grey"} 
                        />
                    )}}
                />
                <Tabs.Screen 
                    name='Insights'
                    options={{ headerShown: false, tabBarIcon: ({ focused }) => (
                    <Ionicons 
                        size={24} 
                        name={focused ? 'bulb': 'bulb-outline'} 
                        color={focused ? "black" : "grey"} 
                        />
                    )}}
                />
                <Tabs.Screen 
                    name='Journal'
                    options={{ headerShown: false, tabBarIcon: ({ focused }) => (
                    <Ionicons 
                        size={24} 
                        name={focused ? 'book': 'book-outline'} 
                        color={focused ? "black" : "grey"} 
                        />
                    )}}
                />
                <Tabs.Screen 
                    name='Profile'
                    options={{ title: "Account", headerShown: false, tabBarIcon: ({ focused }) => (
                    <Ionicons 
                        size={24} 
                        name={focused ? 'person': 'person-outline'} 
                        color={focused ? "black" : "grey"} 
                        />
                    )}}
                />
                <Tabs.Screen 
                    name='input/TextInput'
                    options={{href: null, headerShown: false}}
                />
                <Tabs.Screen 
                    name='input/VoiceInput'
                    options={{href: null, headerShown: false}}
                />

                 {/* Hide admin routes from tab bar */}
                <Tabs.Screen name="admin" options={{ href: null, headerShown: false }} />
                <Tabs.Screen name="admin/users" options={{ href: null, headerShown: false }} />

            </Tabs>
        </UserOnly>
    )
}

export default DashboardLayout;