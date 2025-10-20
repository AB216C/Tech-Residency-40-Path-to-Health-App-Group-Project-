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
                    name='Profile'
                    options={{ headerShown: false, tabBarIcon: ({ focused }) => (
                    <Ionicons 
                        size={24} 
                        name={focused ? 'person': 'person-outline'} 
                        color={focused ? "black" : "blue"} 
                        />
                    )}}
                />
                <Tabs.Screen 
                    name='History'
                />
            </Tabs>
        </UserOnly>
    )
}

export default DashboardLayout;