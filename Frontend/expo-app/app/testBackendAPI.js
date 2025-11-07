import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default function BackendAPI() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch('http://10.0.2.2:5500/v1/healthz');
        const data = await res.json();
        setStatus(data.status || 'unknown');
      } catch (error) {
        console.error('Error fetching API health:', error);
        setStatus('error');
      } finally {
        setLoading(false);
      }
    };
    fetchStatus();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Checking server status...</Text>
      </View>
    );
  }

  return (
    <View style={styles.content1}>
      <Text style={styles.header}>API Health Check</Text>
      <Text style={styles.status}>
        Status: {status === 'ok' ? '🟢 Server is running fine' : '❌ Server issue'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content1: {
    flex: 1,
    padding: 30,
    marginBottom: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  status: {
    padding: 10,
    backgroundColor: '#f1f1f1',
    marginBottom: 10,
    borderRadius: 8,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 20,
  },
});
