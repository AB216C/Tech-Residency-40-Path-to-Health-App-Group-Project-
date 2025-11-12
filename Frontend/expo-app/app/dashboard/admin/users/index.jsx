import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  TextInput,
} from 'react-native';
import axios from 'axios';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';

const API_BASE = 'http://10.0.2.2:5500/v1'; // for Android emulator

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortNewest, setSortNewest] = useState(true);

  const router = useRouter();

  // Fetch users from FastAPI backend
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/users`);
      const data = res.data || [];

      // Sort by newest first (based on created_at)
      const sorted = sortNewest
        ? [...data].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        : [...data].sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
      setUsers(sorted);
      setFilteredUsers(sorted);
    } catch (err) {
      console.error('Error fetching users:', err.message);
      Alert.alert('Error', 'Failed to fetch users. Please check your backend.');
    } finally {
      setLoading(false);
    }
  };

  //Refetch users whenever the screen is focused again
  useFocusEffect(
    useCallback(() => {
      fetchUsers();
    }, [sortNewest])
  );

const deleteUser = async (id) => {
  Alert.alert('Confirm Delete', 'Are you sure you want to delete this user?', [
    { text: 'Cancel', style: 'cancel' },
    {
      text: 'Delete',
      style: 'destructive',
      onPress: async () => {
        try {
          setUsers((prev) => prev.filter((u) => u.id !== id));
          setFilteredUsers((prev) => prev.filter((u) => u.id !== id));
          await axios.delete(`${API_BASE}/users/${id}`);
        } catch (err) {
          console.error('Delete error:', err.message);
          Alert.alert('Error', 'Failed to delete user.');
          fetchUsers();
        }
      },
    },
  ]);
};

  // Handle real-time search (by name or email)
  const handleSearch = (text) => {
    setSearchQuery(text);
    if (!text.trim()) {
      setFilteredUsers(users);
      return;
    }
    const lower = text.toLowerCase();
    const results = users.filter(
      (u) =>
        u.first_name.toLowerCase().includes(lower) ||
        u.last_name.toLowerCase().includes(lower) ||
        u.email.toLowerCase().includes(lower)
    );
    setFilteredUsers(results);
  };

  // Toggle sort order between newest and oldest
  const toggleSortOrder = () => {
    const newSort = !sortNewest;
    setSortNewest(newSort);
    const sorted = newSort
      ? [...filteredUsers].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      : [...filteredUsers].sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    setFilteredUsers(sorted);
  };

  const renderUser = ({ item }) => (
    <View style={styles.userCard}>
      <Text style={styles.userName}>
        {item.first_name} {item.last_name}
      </Text>
      <Text style={styles.userEmail}>{item.email}</Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.actionButton, styles.viewButton]}
          onPress={() => router.push(`/dashboard/admin/users/UserDetailPage?id=${item.id}`)}
        >
          <Text style={styles.buttonText}>View</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => router.push(`/dashboard/admin/users/EditUserPage?id=${item.id}`)}
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => deleteUser(item.id)}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Show spinner while loading users
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading users...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Management</Text>

      <View style={styles.searchSortRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or email..."
          value={searchQuery}
          onChangeText={handleSearch}
        />

        <TouchableOpacity style={styles.sortButton} onPress={toggleSortOrder}>
          <Text style={styles.sortButtonText}>
            {sortNewest ? '↓ Newest' : '↑ Oldest'}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.createButton}
        onPress={() => router.push('/dashboard/admin/users/CreateUserPage')}
      >
        <Text style={styles.createButtonText}>+ Create User</Text>
      </TouchableOpacity>

      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={renderUser}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>No users found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb', padding: 20 },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 20,
    textAlign: 'center',
  },
  searchSortRow: { flexDirection: 'row', marginBottom: 16 },
  searchInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  sortButton: {
    marginLeft: 10,
    backgroundColor: '#2563eb',
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 10,
  },
  sortButtonText: { color: '#fff', fontWeight: '600' },
  createButton: {
    backgroundColor: '#10b981',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  createButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  list: { paddingBottom: 50 },
  userCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  userName: { fontSize: 18, fontWeight: '600', color: '#1e293b' },
  userEmail: { fontSize: 14, color: '#64748b', marginBottom: 10 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between' },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
  },
  viewButton: { backgroundColor: '#3b82f6' },
  editButton: { backgroundColor: '#10b981' },
  deleteButton: { backgroundColor: '#ef4444' },
  buttonText: { color: '#fff', fontWeight: '600' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#64748b', marginTop: 10 },
  emptyText: { textAlign: 'center', color: '#94a3b8', marginTop: 20 },
});