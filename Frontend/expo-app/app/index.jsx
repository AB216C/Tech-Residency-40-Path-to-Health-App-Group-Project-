import { View, StyleSheet, Text, ScrollView } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';

import LoginButton from './(auth)/LoginButton.jsx';
import { useUser } from '../hooks/useUser.js';

import MockAPI from './mockAPI.js';
import BackendAPI from './testBackendAPI.js';
import Spacer from '../components/Spacer.jsx';
import UsersScreen from './usersScreen.js';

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
        <ScrollView>
            <View style={styles.fullScreenContainer}>
                <LoginButton/>
                <Spacer />
                <Text>Mock API testing:</Text>
                <MockAPI/>
                <BackendAPI/>
                <UsersScreen/>
            </View>
        </ScrollView>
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