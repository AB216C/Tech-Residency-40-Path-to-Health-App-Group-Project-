import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function EditUserPage() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [user, setUser] = useState({ email: '', first_name: '', last_name: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Fetch user data
  const fetchUser = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://10.0.2.2:5500/v1/users/${id}`);
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.detail || 'Failed to load user.');
        return;
      }

      setUser({
        email: data.email || '',
        first_name: data.first_name || '',
        last_name: data.last_name || '',
      });
    } catch (err) {
      setMessage('Error fetching user details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // Save changes
  const saveChanges = async () => {
    if (!user.first_name || !user.last_name || !user.email) {
      setMessage('All fields are required.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const res = await fetch(`http://10.0.2.2:5500/v1/users/${id}`, {
        method: 'PUT',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.detail || 'Failed to update user.');
      } else {
        setMessage('User updated successfully!');
        setTimeout(() => router.back(), 800);
      }
    } catch (err) {
      setMessage('Unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Edit User</Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <>
          <TextInput
            style={styles.input}
            value={user.first_name}
            onChangeText={(v) => setUser({ ...user, first_name: v })}
            placeholder="First Name"
          />

          <TextInput
            style={styles.input}
            value={user.last_name}
            onChangeText={(v) => setUser({ ...user, last_name: v })}
            placeholder="Last Name"
          />

          <TextInput
            style={styles.input}
            value={user.email}
            onChangeText={(v) => setUser({ ...user, email: v })}
            placeholder="Email"
            keyboardType="email-address"
          />

          <TouchableOpacity style={styles.saveBtn} onPress={saveChanges}>
            <Text style={styles.saveText}>Save Changes</Text>
          </TouchableOpacity>
        </>
      )}

      {message !== '' && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 25, paddingTop: 60, backgroundColor: '#fff', flex: 1 },
  header: { fontSize: 24, fontWeight: '700', marginBottom: 20, color: '#1e293b' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  saveBtn: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  message: { marginTop: 20, fontSize: 15, color: '#374151', textAlign: 'center' },
});