import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import Constants from 'expo-constants';

const EXPO_PUBLIC_API_URL = Constants.expoConfig.extra.apiUrl;

export default function TestBackendAPI() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const checkAPI = async () => {
    setLoading(true);
    setStatus('');

    try {
      const res = await fetch(`${EXPO_PUBLIC_API_URL}/v1/healthz`); // http://10.0.2.2:5500/v1/healthz
      const data = await res.json();
      setStatus(data.status || 'unknown');
    } catch (error) {
      console.error('Error fetching API health:', error);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={checkAPI}>
        <Text style={styles.buttonText}>Check API Status</Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text>Checking server...</Text>
        </View>
      )}

      {!loading && status !== '' && (
        <Text style={styles.status}>
          {status === 'ok' ? '🟢 Server is running fine' : '❌ Server issue'}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    padding: 20,
  },
  button: {
    backgroundColor: '#09098f',
    padding: 15,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  status: {
    padding: 12,
    backgroundColor: '#f1f1f1',
    borderRadius: 8,
    marginTop: 10,
    fontSize: 16,
  },
  center: {
    alignItems: 'center',
    marginTop: 10,
  },
});