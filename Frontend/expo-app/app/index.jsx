import { View, StyleSheet, Text, ScrollView, ActivityIndicator } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';

import LoginButton from './(auth)/LoginButton.jsx';
import { useUser } from '../hooks/useUser.js';

import BackendAPI from './testBackendAPI.js';
import Spacer from '../components/Spacer.jsx';
import ThemedView from '../components/ThemedView.jsx';

import Constants from 'expo-constants';

const EXPO_PUBLIC_API_URL = Constants.expoConfig.extra.apiUrl;

// Important for auth0 to work
WebBrowser.maybeCompleteAuthSession();

const Index = () => {
    const {user, authChecked, loading} = useUser();
    const router = useRouter();

    useEffect (() => {
        const getUser = async () => {
            // const res = await fetch(`${EXPO_PUBLIC_API_URL}/v1/users/${user.sub}`);
            // console.log(res)
            // if (res.status === 422) {
            //     router.push({
            //         pathname: "/CompleteProfile",
            //         params: {
            //             sub: user.sub,
            //             email: user.email,
            //             name: user.name ?? "",
            //         },
            //     });
            // } else {
            //     router.push('/dashboard');
            // }

            router.push('/dashboard');
        }

        if (authChecked && user) {
            getUser();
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