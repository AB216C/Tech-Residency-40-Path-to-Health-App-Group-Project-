import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import LoginButton from './(auth)/LoginButton.jsx';
import { useUser } from '../hooks/useUser.js';
import Spacer from '../components/Spacer.jsx';
import BackendAPI from './testBackendAPI.js';

WebBrowser.maybeCompleteAuthSession();

export default function Index() {
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    // If the user is logged in, they’ll be redirected to the dashboard
    if (user) {
      router.replace('/dashboard');
    }
  }, [user]);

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