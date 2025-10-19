import { StatusBar } from 'expo-status-bar';
import { Text, View, ScrollView, Dimensions, Platform, StyleSheet } from 'react-native';
import { useState } from 'react';
import * as WebBrowser from 'expo-web-browser';

import LoginButton from './(auth)/LoginButton.jsx';
import { UserProvider } from '../contexts/UserContext.jsx';

// Important for auth0 to work
WebBrowser.maybeCompleteAuthSession();

// --------------------------------------------------------------------------------------
// Styles just for web development of the mobile app
import webDevStyles from './WebDevAppStyles.js';
// --------------------------------------------------------------------------------------

export default function App() {
    const [selectedPhone, setSelectedPhone] = useState('iPhone 13');

    const content = (
        <UserProvider>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.text}>Elre Project</Text>
                <Text style={styles.text}>Welcome to the Path to Health App!</Text>
                <LoginButton/>
            </ScrollView>
        </UserProvider>
    );
    
    // --------------------------------------------------------------------------------------
    // For development on web, can be deleted if we just use Expo Go to view the app
    const isWeb = Platform.OS === 'web';

    const PHONE_SIZES = {
        'iPhone 13': { width: 390, height: 844 },
        'iPhone SE': { width: 375, height: 667 },
        'Pixel 5': { width: 393, height: 851 },
    };

    const window = {
        width: Dimensions.get('window').width * 0.8,
        height: Dimensions.get('window').height * 0.8
    };

    const { width: MOBILE_WIDTH, height: MOBILE_HEIGHT } = PHONE_SIZES[selectedPhone];
    var scale = Math.min(window.width/ MOBILE_WIDTH, window.height/ MOBILE_HEIGHT);
    if (scale > 1) scale = 1;

    if (isWeb) {
        return (
            <View style={webDevStyles.outerContainer}>
                <View style={webDevStyles.selectorContainer}>
                    <Text style={{ marginRight: 10 }}>Select Phone:</Text>
                    <select
                        value={selectedPhone}
                        onChange={(e) => setSelectedPhone(e.target.value)}
                    >
                        {Object.keys(PHONE_SIZES).map((name) => (
                        <option key={name} value={name}>{name}</option>
                        ))}
                    </select>
                </View>

                {/* Scaled phone frame */}
                <View
                    style={[
                        webDevStyles.phoneFrame,
                        {
                        width: MOBILE_WIDTH * scale,
                        height: MOBILE_HEIGHT * scale,
                        },
                    ]}
                >
                    <View style={webDevStyles.statusBar}>
                        <Text style={webDevStyles.statusText}>0:00</Text>
                    </View>

                    {content}

                    <View style={webDevStyles.homeIndicator} />
                </View>

                <StatusBar style="auto" />
            </View>
        );
    }
    // --------------------------------------------------------------------------------------

    // Mobile: full-screen normal view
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