import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import Styles from './testBackendAPISyles.js';

export default function BackendAPI() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch('http://10.0.2.2:5500/v1/healthz'); // To get this to run, do 'http://localhost:5500/v1/healthz' for web or 'http://10.0.2.2:5500/v1/healthz' for android emulator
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
      <View style={Styles.center}>
        <ActivityIndicator size="large" color="#09098f" />
        <Text>Checking server status...</Text>
      </View>
    );
  }

  return (
    <View style={Styles.content1}>
      <Text style={Styles.header}>API Health Check</Text>
      <Text style={Styles.status}>
        Status: {status === 'ok' ? '✅ Server is running fine' : '❌ Server issue'}
      </Text>
    </View>
  );
}

