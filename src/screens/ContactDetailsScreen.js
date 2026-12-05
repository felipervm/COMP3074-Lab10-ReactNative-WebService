import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import DetailRow from '../components/DetailRow';
import { getUser } from '../api/usersApi';

export default function ContactDetailsScreen({ route }) {
  const { userId } = route.params;
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUser = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getUser(userId);
      if (!data || !data.id) {
        throw new Error('Contact not found.');
      }
      setUser(data);
    } catch (err) {
      setError(err.message || 'Unable to load contact.');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  async function dialPhoneNumber(phoneNumber) {
    // Drop JSONPlaceholder extension notation from the dialer's number.
    // The full original phone is still displayed to the user.
    const normalized = String(phoneNumber ?? '')
      .replace(/\s*(x|ext\.?)\s*\d+$/i, '')
      .replace(/[^\d+*#]/g, '');
    const url = `tel:${normalized}`;

    try {
      const supported = await Linking.canOpenURL(url);
      if (!supported) {
        Alert.alert('Dialer unavailable', 'This Android emulator does not support phone links.');
        return;
      }
      await Linking.openURL(url);
    } catch (err) {
      Alert.alert('Dialer unavailable', 'The phone application could not be opened.');
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2756a1" />
        <Text style={styles.message}>Loading contact...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Unable to load contact: {error}</Text>
        <Pressable style={styles.retry} onPress={loadUser}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  if (!user) return null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.initial}>{user.name.charAt(0)}</Text>
        </View>
        <Text style={styles.title}>{user.name}</Text>
        <Text style={styles.subtitle}>@{user.username}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>Contact information</Text>
        <DetailRow label="ID" value={user.id} />
        <DetailRow label="Username" value={user.username} />
        <DetailRow label="Email" value={user.email} />
        <Text style={styles.label}>Phone — tap to open dialer</Text>
        <Pressable accessibilityRole="link" onPress={() => dialPhoneNumber(user.phone)}>
          <Text style={styles.link}>{user.phone}</Text>
        </Pressable>
        <DetailRow label="Website" value={user.website} />
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>Address</Text>
        <DetailRow label="Street" value={user.address?.street} />
        <DetailRow label="Suite" value={user.address?.suite} />
        <DetailRow label="City" value={user.address?.city} />
        <DetailRow label="Zip code" value={user.address?.zipcode} />
        <DetailRow label="Latitude" value={user.address?.geo?.lat} />
        <DetailRow label="Longitude" value={user.address?.geo?.lng} />
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>Company</Text>
        <DetailRow label="Name" value={user.company?.name} />
        <DetailRow label="Catch phrase" value={user.company?.catchPhrase} />
        <DetailRow label="Business" value={user.company?.bs} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 36 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  message: { marginTop: 12, color: '#52657c', fontSize: 15 },
  error: { color: '#b4233b', textAlign: 'center', fontSize: 15, marginBottom: 16 },
  retry: { backgroundColor: '#2455a4', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 9 },
  retryText: { color: '#fff', fontWeight: '700' },
  profile: { alignItems: 'center', paddingTop: 14, paddingBottom: 20 },
  avatar: { width: 74, height: 74, borderRadius: 37, backgroundColor: '#e0edff', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  initial: { fontSize: 30, color: '#2455a4', fontWeight: '800' },
  title: { fontSize: 25, fontWeight: '800', color: '#15263e', textAlign: 'center' },
  subtitle: { marginTop: 4, fontSize: 15, color: '#6b7d94' },
  card: { padding: 18, backgroundColor: '#fff', borderRadius: 14, marginBottom: 14 },
  section: { fontSize: 19, fontWeight: '800', color: '#18385e', paddingBottom: 9, borderBottomColor: '#e2e8f0', borderBottomWidth: 1 },
  label: { marginTop: 11, fontSize: 12, fontWeight: '700', color: '#61738c', textTransform: 'uppercase' },
  link: { marginTop: 7, marginBottom: 12, fontSize: 16, color: '#1667bd', textDecorationLine: 'underline' },
});
