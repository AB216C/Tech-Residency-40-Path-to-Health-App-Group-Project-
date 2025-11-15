import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { useLocalSearchParams, useRouter } from 'expo-router';

const API_BASE = 'http://10.0.2.2:5500/v1';

export default function EditUserPage() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await axios.get(`${API_BASE}/users/${id}`);
        setForm(res.data);
      } catch {
        Alert.alert('Error', 'Failed to load user');
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [id]);

  const handleUpdate = async () => {
    if (!form.first_name || !form.last_name || !form.email) {
      Alert.alert('All fields are required');
      return;
    }

    try {
      await axios.put(`${API_BASE}/users/${id}`, form);
      Alert.alert('Success', 'User updated successfully');
      router.back();
    } catch {
      Alert.alert('Error', 'Failed to update user');
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit User</Text>
      <TextInput
        placeholder="First Name"
        style={styles.input}
        value={form.first_name}
        onChangeText={(t) => setForm({ ...form, first_name: t })}
      />
      <TextInput
        placeholder="Last Name"
        style={styles.input}
        value={form.last_name}
        onChangeText={(t) => setForm({ ...form, last_name: t })}
      />
      <TextInput
        placeholder="Email"
        style={styles.input}
        keyboardType="email-address"
        value={form.email}
        onChangeText={(t) => setForm({ ...form, email: t })}
      />
      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Update</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 15 },
  button: { backgroundColor: '#2563eb', paddingVertical: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});