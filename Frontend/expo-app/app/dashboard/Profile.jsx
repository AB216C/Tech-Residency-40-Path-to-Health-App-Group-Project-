import { useEffect, useState } from 'react';
import Spacer from '../../components/Spacer';
import ThemedText from '../../components/ThemedText';
import ThemedView from '../../components/ThemedView';
import { useUser } from '../../hooks/useUser';
import { Image, Text, StyleSheet, Dimensions, Pressable, ActivityIndicator } from 'react-native';
import Constants from 'expo-constants';
import getUser from '../../components/getUser';

const EXPO_PUBLIC_API_URL = Constants.expoConfig.extra.apiUrl;

const {width: screenWidth} = Dimensions.get('window');

const Profile = () => {
    const { user, logout, loading, deleteUser } = useUser();
    // const [userData, setUserData] = useState(null);

    // useEffect(() => {
    //     const fetchUserData = async () => {
    //         const userData = await getUser();

    //         if (!userData) {
    //             console.log("error fetching user data");
    //         }
    //         setUserData(userData);
    //     }
        
    //     fetchUserData();
    // }, [])

    return (
        <ThemedView safe='true' style={styles.fullScreenContainer}>
            <ThemedText title='true'>Account</ThemedText>

            {/* <ThemedText style={styles.settings}>
                <ThemedText style={{fontWeight: 'bold', textAlign: 'left'}}>Name: </ThemedText>
                {userData.first_name} {userData.last_name}
            </ThemedText> */}
            <ThemedText style={styles.settings}>
                <ThemedText style={{fontWeight: 'bold'}}>Email: </ThemedText>
                {user.email}
            </ThemedText>

            <Spacer height={40} />

            <Pressable 
                style={({pressed}) => [
                    styles.logoutButton,
                    pressed && styles.pressedButton
                ]}
                onPress={logout}
            >
                <ThemedText style={styles.buttonText}>Logout</ThemedText>
            </Pressable>

            <Pressable 
                style={{marginVertical: 15}}
                onPress={deleteUser}
            >
                <ThemedText style={styles.deleteAccountButton}>Delete Account</ThemedText>
            </Pressable>

            {loading ? <ActivityIndicator size="large" /> : null}

        </ThemedView>
    )
}

export default Profile;

const styles = StyleSheet.create({
    fullScreenContainer: {
        flex: 1,
        alignItems: 'center',
    },
    settings: {
        width: '100%',
        paddingTop: 30,
        paddingHorizontal: screenWidth * 0.1,
        textAlign: 'left'
    },
    logoutButton: {
        width: screenWidth * 0.8,
        alignItems: "center",
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderRadius: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 4,
        backgroundColor: '#d53c3cff'
    },
    pressedButton: {
        backgroundColor: '#8d2626ff',
        transform: [{scale: 0.97}]
    },
    buttonText: {
        fontWeight: 'bold',
        color: "white",
    },
    deleteAccountButton: {
        color: 'red',
        fontWeight: 'bold',
    }
})