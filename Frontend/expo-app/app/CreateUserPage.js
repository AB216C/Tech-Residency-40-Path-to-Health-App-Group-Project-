import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';
import { useRouter } from 'expo-router';

export default function CreateUserPage() {
  const router = useRouter();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const createUser = async () => {
    if (!firstName || !lastName || !email) {
      setMessage("First name, last name, and email are required.");
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const res = await fetch("http://10.0.2.2:5500/v1/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          email: email
        })
      });

      const data = await res.json();

      if (!res.ok) {
        // Handle structured FastAPI validation errors
        if (Array.isArray(data.detail)) {
          setMessage(data.detail[0]?.msg || "Failed to create user.");
        } else if (typeof data.detail === "string") {
          setMessage(data.detail);
        } else {
          setMessage("Failed to create user.");
        }
      } else {
        setMessage("  User created successfully!");
        setTimeout(() => router.back(), 1000);
      }
    } catch (err) {
      setMessage("Unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Create User</Text>

      <TextInput
        style={styles.input}
        placeholder="First Name"
        value={firstName}
        onChangeText={setFirstName}
      />

      <TextInput
        style={styles.input}
        placeholder="Last Name"
        value={lastName}
        onChangeText={setLastName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity style={styles.button} onPress={createUser}>
        <Text style={styles.buttonText}>Create User</Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
        </View>
      )}

      {message !== "" && (
        <Text style={styles.message}>
          {typeof message === "object"
            ? JSON.stringify(message)
            : message}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flex: 1
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 25
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 14,
    borderRadius: 8,
    marginBottom: 15
  },
  button: {
    backgroundColor: "#1e40af",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center"
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600"
  },
  message: {
    marginTop: 20,
    fontSize: 16,
    color: "#333"
  },
  center: {
    marginTop: 15,
    alignItems: "center"
  }
});