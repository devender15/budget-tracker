import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Check, LogOut } from 'lucide-react-native';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { Radius, Spacing } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import { useLlmConfig, useSaveLlmConfig } from '@/features/llm/config';
import { PROVIDERS, emptyLlmConfig, type LlmConfig, type LlmProvider } from '@/features/llm/types';
import { useTheme } from '@/hooks/use-theme';

export default function SettingsScreen() {
  const t = useTheme();
  const { user, signOut } = useAuth();
  const { data: saved } = useLlmConfig();
  const save = useSaveLlmConfig();

  const [config, setConfig] = useState<LlmConfig>(emptyLlmConfig);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    if (saved) setConfig(saved);
  }, [saved]);

  function setProvider(provider: LlmProvider) {
    const def = PROVIDERS.find((p) => p.id === provider)?.defaultModel ?? '';
    setConfig((c) => ({ ...c, provider, model: c.model || def }));
  }

  async function onSave() {
    await save.mutateAsync(config);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1800);
  }

  const initial = (user?.displayName ?? user?.email ?? '?').charAt(0).toUpperCase();

  return (
    <Screen title="Settings">
      {/* Profile */}
      <Card style={styles.profile}>
        <View style={[styles.avatar, { backgroundColor: t.accentMuted }]}>
          <Text style={[styles.avatarText, { color: t.accent }]}>{initial}</Text>
        </View>
        <View style={styles.flex}>
          <Text style={[styles.name, { color: t.text }]}>{user?.displayName ?? 'You'}</Text>
          <Text style={[styles.email, { color: t.textSecondary }]}>{user?.email}</Text>
        </View>
      </Card>

      {/* AI provider */}
      <Text style={[styles.sectionTitle, { color: t.text }]}>AI assistant</Text>
      <Text style={[styles.sectionHint, { color: t.textSecondary }]}>
        Bring your own key. It&apos;s stored on your account and only readable by you.
      </Text>
      <Card style={styles.section}>
        <View style={styles.chips}>
          {PROVIDERS.map((p) => {
            const active = config.provider === p.id;
            return (
              <Pressable
                key={p.id}
                onPress={() => setProvider(p.id)}
                style={[
                  styles.chip,
                  { borderColor: active ? t.accent : t.border, backgroundColor: active ? t.accentMuted : 'transparent' },
                ]}>
                <Text style={{ color: active ? t.accent : t.textSecondary, fontWeight: '600', fontSize: 13 }}>
                  {p.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <TextField
          label="API key"
          value={config.apiKey}
          onChangeText={(apiKey) => setConfig((c) => ({ ...c, apiKey }))}
          placeholder="sk-..."
          secureTextEntry
          autoCapitalize="none"
        />
        <TextField
          label="Model"
          value={config.model}
          onChangeText={(model) => setConfig((c) => ({ ...c, model }))}
          placeholder="e.g. gpt-4o"
          autoCapitalize="none"
        />

        {config.provider === 'azure' && (
          <>
            <TextField
              label="Azure endpoint"
              value={config.azureEndpoint ?? ''}
              onChangeText={(azureEndpoint) => setConfig((c) => ({ ...c, azureEndpoint }))}
              placeholder="https://<resource>.openai.azure.com"
              autoCapitalize="none"
            />
            <TextField
              label="Deployment name"
              value={config.azureDeployment ?? ''}
              onChangeText={(azureDeployment) => setConfig((c) => ({ ...c, azureDeployment }))}
              placeholder="my-gpt4o-deployment"
              autoCapitalize="none"
            />
          </>
        )}

        <Button
          title={savedFlash ? 'Saved' : 'Save'}
          onPress={onSave}
          loading={save.isPending}
        />
        {savedFlash ? (
          <View style={styles.savedRow}>
            <Check color={t.income} size={16} />
            <Text style={{ color: t.income, fontSize: 13 }}>Key saved to your account</Text>
          </View>
        ) : null}
      </Card>

      <Button title="Sign out" variant="secondary" onPress={signOut} style={styles.signOut} />
      <View style={styles.signOutIconHint}>
        <LogOut color={t.textSecondary} size={14} />
        <Text style={{ color: t.textSecondary, fontSize: 12 }}>
          You&apos;ll need your email and password to sign back in.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  profile: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  avatar: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 22, fontWeight: '700' },
  name: { fontSize: 18, fontWeight: '700' },
  email: { fontSize: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginTop: Spacing.two },
  sectionHint: { fontSize: 13, lineHeight: 18, marginTop: -Spacing.two },
  section: { gap: Spacing.three },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  chip: { borderWidth: 1, borderRadius: Radius.full, paddingHorizontal: Spacing.three, paddingVertical: Spacing.two },
  savedRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one, justifyContent: 'center' },
  signOut: { marginTop: Spacing.two },
  signOutIconHint: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one, justifyContent: 'center', marginTop: Spacing.one },
});
