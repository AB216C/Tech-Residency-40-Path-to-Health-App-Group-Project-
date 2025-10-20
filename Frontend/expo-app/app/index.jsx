import { View, StyleSheet } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';

import LoginButton from './(auth)/LoginButton.jsx';
import { useUser } from '../hooks/useUser.js';

// Important for auth0 to work
WebBrowser.maybeCompleteAuthSession();

const Index = () => {
    const {user} = useUser();
    const router = useRouter();

    useEffect(() => {
        if (user) {
            router.replace('/dashboard');
        }
    }, [user]);

    return (
        <View style={styles.fullScreenContainer}>
            <LoginButton/>
        </View>
    );
}

export default Index;

const styles = StyleSheet.create({
    fullScreenContainer: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
})