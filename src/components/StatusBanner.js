import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme/colors';

// status: 'loading' | 'success' | 'error'
export default function StatusBanner({ status, successText, errorText }) {
  if (status === 'idle') return null;

  const config = {
    loading: {
      bg: '#EDE9FE',
      color: colors.primaryDark,
      icon: null,
      text: 'Sedang memuat data...',
    },
    success: {
      bg: '#DCFCE7',
      color: colors.success,
      icon: 'checkmark-circle',
      text: successText || 'Data berhasil ditampilkan',
    },
    error: {
      bg: '#FEE2E2',
      color: colors.error,
      icon: 'alert-circle',
      text: errorText || 'Gagal memuat data',
    },
  }[status];

  if (!config) return null;

  return (
    <View style={[styles.container, { backgroundColor: config.bg }]}>
      {status === 'loading' ? (
        <ActivityIndicator size="small" color={config.color} />
      ) : (
        <Ionicons name={config.icon} size={16} color={config.color} />
      )}
      <Text style={[styles.text, { color: config.color }]}>{config.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
  },
  text: {
    marginLeft: spacing.sm,
    fontSize: 13,
    fontWeight: '600',
  },
});
