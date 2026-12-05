import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import ContactRow from '../components/ContactRow';
import { getUsers } from '../api/usersApi';

export default function ContactListScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getUsers();
      if (!Array.isArray(data)) {
        throw new Error('Unexpected response from the web service.');
      }
      setUsers(data);
    } catch (err) {
      setError(err.message || 'Unable to load contacts.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2756a1" />
        <Text style={styles.message}>Loading contacts...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Unable to load contacts: {error}</Text>
        <Pressable style={styles.retry} onPress={loadUsers}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={
        <View style={styles.intro}>
          <Text style={styles.heading}>Contacts</Text>
          <Text style={styles.subtitle}>
            {users.length} contacts loaded from JSONPlaceholder
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <ContactRow
          user={item}
          onPress={() => navigation.navigate('Details', { userId: item.id })}
        />
      )}
      ListEmptyComponent={
        <Text style={styles.message}>No contacts available.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  message: { marginTop: 12, fontSize: 15, color: '#52657c', textAlign: 'center' },
  error: { color: '#b4233b', textAlign: 'center', fontSize: 15, marginBottom: 16 },
  retry: { backgroundColor: '#2455a4', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 9 },
  retryText: { color: '#ffffff', fontWeight: '700' },
  intro: { paddingHorizontal: 18, paddingVertical: 20 },
  heading: { color: '#142640', fontSize: 28, fontWeight: '800' },
  subtitle: { marginTop: 4, color: '#62758e', fontSize: 14 },
});
