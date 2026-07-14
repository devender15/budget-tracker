import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { Spacing } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import { useTheme } from '@/hooks/use-theme';
import { isFirebaseConfigured } from '@/lib/firebase';
import { authErrorMessage } from '@/features/auth/errors';

export default function SignIn() {
  const t = useTheme();
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setError(null);
    setLoading(true);
    try {
      await signIn(email, password);
      router.replace('/(app)');
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={[styles.brand, { color: t.accent }]}>Ledger</Text>
            <Text style={[styles.title, { color: t.text }]}>Welcome back</Text>
            <Text style={[styles.subtitle, { color: t.textSecondary }]}>
              Every rupee, accounted for.
            </Text>
          </View>

          {!isFirebaseConfigured && (
            <Text style={[styles.warn, { color: t.danger }]}>
              Firebase isn&apos;t configured yet. Add your keys to a .env file (see .env.example),
              then restart Expo.
            </Text>
          )}

          <View style={styles.form}>
            <TextField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
            />
            <TextField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              secureTextEntry
              autoComplete="password"
            />
            {error ? <Text style={[styles.error, { color: t.danger }]}>{error}</Text> : null}
            <Button title="Sign in" onPress={onSubmit} loading={loading} />
          </View>

          <View style={styles.footer}>
            <Text style={{ color: t.textSecondary }}>New here? </Text>
            <Link href="/(auth)/sign-up" style={[styles.link, { color: t.accent }]}>
              Create an account
            </Link>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    justifyContent: 'center',
    gap: Spacing.five,
  },
  header: { gap: Spacing.one },
  brand: { fontSize: 15, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  title: { fontSize: 34, fontWeight: '700', marginTop: Spacing.two },
  subtitle: { fontSize: 16 },
  warn: { fontSize: 13, lineHeight: 18 },
  form: { gap: Spacing.three },
  error: { fontSize: 13 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  link: { fontWeight: '600' },
});
