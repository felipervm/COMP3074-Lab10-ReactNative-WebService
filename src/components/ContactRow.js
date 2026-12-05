import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ContactRow({ user, onPress }) {
  const initials = user.name
    .split(' ')
    .slice(0, 2)
    .map(part => part[0] || '')
    .join('')
    .toUpperCase();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View details for ${user.name}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.avatar}>
        <Text style={styles.initials}>{initials}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#dce4ee',
  },
  pressed: { opacity: 0.55 },
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#e5eefc',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  initials: { color: '#2455a4', fontWeight: '800', fontSize: 15 },
  textContainer: { flex: 1 },
  name: { color: '#142640', fontSize: 17, fontWeight: '700' },
  email: { marginTop: 4, color: '#63748a', fontSize: 13 },
  chevron: { fontSize: 29, color: '#8d9eb2', paddingLeft: 8 },
});
