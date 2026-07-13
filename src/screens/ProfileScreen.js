import React from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import AppButton from '../components/AppButton';
import { colors, radius, spacing } from '../theme/colors';

const profileImageRafli = require('../../assets/images/profile-rafli.jpg');

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const avatarSource =
    user?.image === 'custom'
      ? profileImageRafli
      : { uri: user?.image || 'https://dummyjson.com/icon/user/128' };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Image source={avatarSource} style={styles.avatar} />
        <Text style={styles.name}>
          {user?.firstName} {user?.lastName}
        </Text>
        <Text style={styles.email}>{user?.email}</Text>
        <Text style={styles.username}>@{user?.username}</Text>
      </View>

      <View style={{ marginTop: spacing.xl }}>
        <AppButton title="Keluar" variant="outline" onPress={logout} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    padding: spacing.xl,
    marginTop: spacing.lg,
  },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: '#F1F0F7' },
  name: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: spacing.md },
  email: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
  username: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
});
