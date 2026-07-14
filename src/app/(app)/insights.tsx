import { StyleSheet, Text, View } from 'react-native';
import { Sparkles } from 'lucide-react-native';

import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function Insights() {
  const t = useTheme();
  return (
    <Screen title="Insights">
      <Card style={styles.empty}>
        <View style={[styles.icon, { backgroundColor: t.accentMuted }]}>
          <Sparkles color={t.accent} size={26} />
        </View>
        <Text style={[styles.title, { color: t.text }]}>Your AI money analyst</Text>
        <Text style={[styles.body, { color: t.textSecondary }]}>
          Soon you&apos;ll ask questions about your spending in plain language and get charts back —
          powered by your own LLM key. Add one in Settings.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: { alignItems: 'center', gap: Spacing.two, paddingVertical: Spacing.five },
  icon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '700' },
  body: { fontSize: 14, textAlign: 'center', lineHeight: 20, maxWidth: 280 },
});
