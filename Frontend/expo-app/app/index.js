import { StatusBar } from 'expo-status-bar';
import { Text, View, ScrollView, Dimensions, Platform } from 'react-native';
import { useState } from 'react';
import styles from './AppStyles.js';
import MockAPI from './mockAPI.js';
import BackendAPI from './testBackendAPI.js';

export default function App() {
    const [selectedPhone, setSelectedPhone] = useState('iPhone 13');
    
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

    const content = (
        <ScrollView contentContainerStyle={styles.scrollContent}>
            <Text style={styles.header}>Elre Project</Text>
            <Text style={styles.subheader}>Welcome to the Path to Health App!</Text>
            <MockAPI/>
            <BackendAPI/>
        </ScrollView>
    );

    if (isWeb) {
        return (
            <View style={styles.outerContainer}>
                <View style={styles.selectorContainer}>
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
                        styles.phoneFrame,
                        {
                        width: MOBILE_WIDTH * scale,
                        height: MOBILE_HEIGHT * scale,
                        },
                    ]}
                >
                    <View style={styles.statusBar}>
                        <Text style={styles.statusText}>0:00</Text>
                    </View>

                    {content}

                    <View style={styles.homeIndicator} />
                </View>

                <StatusBar style="auto" />
            </View>
        );
    }

    // Mobile: full-screen normal view
    return (
        <View style={styles.fullScreenContainer}>
            {content}
            <StatusBar style="auto" />
        </View>
    );
}
