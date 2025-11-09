import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function EditUserPage() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [user, setUser] = useState({ email: '', full_name: '' });

  const fetchUser = async () => {
    const res = await fetch(`http://10.0.2.2:5500/v1/users/${id}`);
    const data = await res.json();
    setUser(data);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const saveChanges = async () => {
    await fetch(`http://10.0.2.2:5500/v1/users/${id}`, {
      method: 'PUT',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Edit User</Text>

      <TextInput
        style={styles.input}
        value={user.email}
        onChangeText={(v) => setUser({ ...user, email: v })}
        placeholder="Email"
      />

      <TextInput
        style={styles.input}
        value={user.full_name}
        onChangeText={(v) => setUser({ ...user, full_name: v })}
        placeholder="Full Name"
      />

      <TouchableOpacity style={styles.saveBtn} onPress={saveChanges}>
        <Text style={styles.saveText}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 25, paddingTop: 60 },
  header: { fontSize: 24, fontWeight: '700', marginBottom: 20 },
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 12,
    borderRadius: 10, marginBottom: 15
  },
  saveBtn: {
    backgroundColor: '#09098f',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },
  saveText: { color: '#fff', fontSize: 16, fontWeight: '600' }
});