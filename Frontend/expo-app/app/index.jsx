import { StatusBar } from 'expo-status-bar';
import { Text, View, ScrollView, Dimensions, Platform, StyleSheet } from 'react-native';
import { useState } from 'react';
import * as WebBrowser from 'expo-web-browser';

import LoginButton from './(auth)/LoginButton.jsx';
import { UserProvider } from '../contexts/UserContext.jsx';

// Important for auth0 to work
WebBrowser.maybeCompleteAuthSession();

export default function App() {
    const content = (
        <UserProvider>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.text}>Elre Project</Text>
                <Text style={styles.text}>Welcome to the Path to Health App!</Text>
                <LoginButton/>
            </ScrollView>
        </UserProvider>
    );
    
    return (
        <View style={styles.fullScreenContainer}>
            {content}
        </View>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        padding: 20,
        alignItems: 'center',
    },
    text: {
        fontSize: 20,
        marginVertical: 10,
    },
    fullScreenContainer: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
})