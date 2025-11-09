import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

export default function UserDetailPage() {
  const { id } = useLocalSearchParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://10.0.2.2:5500/v1/users/${id}`);
      const data = await res.json();
      setUser(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;
  if (!user) return <Text>User not found.</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>User Detail</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user.email}</Text>

        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>{user.full_name}</Text>

        <Text style={styles.label}>ID:</Text>
        <Text style={styles.value}>{user.id}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30, paddingTop: 60 },
  header: { fontSize: 24, fontWeight: '700', marginBottom: 20 },
  card: { backgroundColor: '#eee', padding: 20, borderRadius: 10 },
  label: { fontWeight: '700', marginTop: 10 },
  value: { marginBottom: 5 },
});