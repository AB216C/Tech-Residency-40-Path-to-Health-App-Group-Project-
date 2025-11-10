import { View, StyleSheet, Text, ScrollView, ActivityIndicator } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import LoginButton from './(auth)/LoginButton.jsx';
import { useUser } from '../hooks/useUser.js';
import Spacer from '../components/Spacer.jsx';
import ThemedView from '../components/ThemedView.jsx';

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
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to the App</Text>
      <Spacer />

      {/* Auth0 Login Button */}
      <LoginButton />

      <Spacer />

      <BackendAPI/>


      {/* Navigation Button to Users Page */}
      <TouchableOpacity
        style={styles.manageButton}
        onPress={() => router.push('/users')}
      >
        <Text style={styles.manageText}>User Management</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 20,
  },
  manageButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  manageText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});