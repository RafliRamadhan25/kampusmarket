import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';
import StatusBanner from '../components/StatusBanner';
import { colors, spacing } from '../theme/colors';

export default function LoginScreen({ navigation }) {
  const { login, isLoading, error, clearError } = useAuth();
  const [username, setUsername] = useState('rafli');
  const [password, setPassword] = useState('rafli123');
  const [touched, setTouched] = useState(false);

  const handleLogin = async () => {
    setTouched(true);
    clearError();
    if (!username.trim() || !password.trim()) return;
    await login(username.trim(), password);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>KM</Text>
          </View>
          <Text style={styles.title}>KampusMarket</Text>
          <Text style={styles.subtitle}>Jual-beli barang bekas mahasiswa</Text>
        </View>

        {error ? <StatusBanner status="error" errorText={error} /> : null}

        <InputField
          label="Username"
          value={username}
          onChangeText={setUsername}
          placeholder="Masukkan username"
          error={touched && !username.trim() ? 'Username wajib diisi' : null}
        />
        <InputField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Masukkan password"
          secureTextEntry
          error={touched && !password.trim() ? 'Password wajib diisi' : null}
        />

        <AppButton title="Masuk" onPress={handleLogin} loading={isLoading} />

        <Text style={styles.hint}>
          Gunakan akun: username "rafli" / password "rafli123"
        </Text>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Belum punya akun? </Text>
          <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
            Daftar di sini
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  logoText: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
  },
  hint: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  footerText: {
    color: colors.textMuted,
    fontSize: 13,
  },
  link: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
});
