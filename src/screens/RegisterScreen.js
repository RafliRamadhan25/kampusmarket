import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';
import StatusBanner from '../components/StatusBanner';
import { registerUser } from '../api/authApi';
import { validateName, validateEmail, validatePassword } from '../utils/validators';
import { colors, spacing } from '../theme/colors';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const newErrors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(newErrors);
    return !newErrors.name && !newErrors.email && !newErrors.password;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    setStatus('loading');
    setApiError('');
    try {
      await registerUser({ name, email, password });
      setStatus('success');
      Alert.alert('Berhasil', 'Akun berhasil dibuat. Silakan login.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (e) {
      setStatus('error');
      setApiError(e.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Daftar Akun</Text>
        <Text style={styles.subtitle}>Buat akun untuk mulai jual-beli di KampusMarket</Text>

        {status === 'loading' && <StatusBanner status="loading" />}
        {status === 'error' && <StatusBanner status="error" errorText={apiError} />}

        <InputField
          label="Nama Lengkap"
          value={name}
          onChangeText={setName}
          placeholder="cth. Budi Santoso"
          autoCapitalize="words"
          error={errors.name}
        />
        <InputField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="cth. budi@student.uir.ac.id"
          keyboardType="email-address"
          error={errors.email}
        />
        <InputField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Minimal 6 karakter"
          secureTextEntry
          error={errors.password}
        />

        <AppButton title="Daftar" onPress={handleRegister} loading={status === 'loading'} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Sudah punya akun? </Text>
          <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
            Masuk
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
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: spacing.lg,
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
