import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function DetailRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text selectable style={styles.value}>{String(value ?? 'N/A')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#e2e8f0' },
  label: { fontSize: 12, fontWeight: '700', color: '#61738c', textTransform: 'uppercase', letterSpacing: 0.6 },
  value: { marginTop: 5, fontSize: 16, color: '#142640' },
});
