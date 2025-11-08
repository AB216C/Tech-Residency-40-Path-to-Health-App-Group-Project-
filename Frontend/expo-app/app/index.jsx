import { View, StyleSheet, Text, ScrollView, ActivityIndicator } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';

import LoginButton from './(auth)/LoginButton.jsx';
import { useUser } from '../hooks/useUser.js';

import MockAPI from './mockAPI.js';
import BackendAPI from './testBackendAPI.js';
import Spacer from '../components/Spacer.jsx';
import ThemedView from '../components/ThemedView.jsx';

// Important for auth0 to work
WebBrowser.maybeCompleteAuthSession();

const Index = () => {
    const {user, authChecked, loading} = useUser();
    const router = useRouter();

    useEffect (() => {
        if (authChecked && user) {
            router.replace('/dashboard');
        }
    }, [authChecked, user]);

    if (!authChecked || loading || (authChecked && user)) {
        return (
            <ThemedView safe='true' style={styles.fullScreenContainer}>
                <ActivityIndicator size="large" />
            </ThemedView>
        )
    }

    return (
        <ScrollView>
            <View style={styles.fullScreenContainer}>
                <LoginButton/>
                <Spacer />
                <Text>Mock API testing:</Text>
                <MockAPI/>
                <BackendAPI/>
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