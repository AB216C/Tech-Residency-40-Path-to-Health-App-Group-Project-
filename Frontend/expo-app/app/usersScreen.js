import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet, ActivityIndicator, Alert } from "react-native";
import axios from "axios";

export default function UsersScreen() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // 🌐 Adjust backend URL depending on device:
//   const BASE_URL = "http://10.0.2.2:5500/v1/users"; // Android Emulator
  const BASE_URL = "http://localhost:5500/v1/users"; // iOS Simulator
  // const BASE_URL = "http://192.168.x.x:5500/v1/users"; // Real device (replace with your computer IP)

  // 🔹 Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(BASE_URL);
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
      Alert.alert("Error", "Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Add new user
  const createUser = async () => {
    if (!name || !email) {
      Alert.alert("Validation", "Please enter both name and email.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(BASE_URL, { name, email });
      setUsers((prev) => [...prev, response.data]); // update UI immediately
      setName("");
      setEmail("");
      Alert.alert("Success", "User created successfully!");
    } catch (error) {
      console.error("Error creating user:", error);
      Alert.alert("Error", "Failed to create user.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👥 Users</Text>

      {/* 🧾 Add User Form */}
      <TextInput
        style={styles.input}
        placeholder="Enter name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <Button title="Add User" onPress={createUser} />

      <View style={{ height: 20 }} />

      {/* 🔄 Loading */}
      {loading && <ActivityIndicator size="large" color="#007AFF" />}

      {/* 📋 Display Users */}
      <FlatList
        data={users}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={({ item }) => (
          <View style={styles.userCard}>
            <Text style={styles.userName}>{item.name}</Text>
            <Text style={styles.userEmail}>{item.email}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: {
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  userCard: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  userName: { fontSize: 18, fontWeight: "600" },
  userEmail: { fontSize: 14, color: "#555" },
});