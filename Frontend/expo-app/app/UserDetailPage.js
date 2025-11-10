

import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

export default function UserDetailPage() {
  const { id } = useLocalSearchParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUser = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`http://10.0.2.2:5500/v1/users/${id}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.detail || 'Failed to fetch user details.');
        return;
      }

      setUser(data);
    } catch (e) {
      setError('Network error or server unavailable.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );

  if (error)
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );

  if (!user)
    return (
      <View style={styles.center}>
        <Text style={styles.error}>User not found.</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>User Details</Text>

      <View style={styles.card}>
        <Text style={styles.label}>First Name:</Text>
        <Text style={styles.value}>{user.first_name}</Text>

        <Text style={styles.label}>Last Name:</Text>
        <Text style={styles.value}>{user.last_name}</Text>

        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user.email}</Text>

        <Text style={styles.label}>User ID:</Text>
        <Text style={styles.value}>{user.id}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30, paddingTop: 60, backgroundColor: '#fff', flex: 1 },
  header: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 25,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#f3f4f6',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  label: {
    fontWeight: '600',
    marginTop: 12,
    color: '#334155',
  },
  value: {
    fontSize: 16,
    color: '#111827',
    marginTop: 3,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: {
    color: 'red',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});