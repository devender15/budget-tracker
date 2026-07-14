import { StyleSheet, Text, View } from 'react-native';
import { Plus, Wallet } from 'lucide-react-native';

import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import { useTheme } from '@/hooks/use-theme';
import { formatMoney } from '@/lib/format';

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Home() {
  const t = useTheme();
  const { user } = useAuth();
  const firstName = user?.displayName?.split(' ')[0] ?? 'there';

  return (
    <Screen>
      <View style={styles.hello}>
        <Text style={[styles.greeting, { color: t.textSecondary }]}>{greeting()},</Text>
        <Text style={[styles.name, { color: t.text }]}>{firstName}</Text>
      </View>

      {/* Net worth hero — numbers are the hero of a money app. */}
      <Card style={styles.hero}>
        <Text style={[styles.heroLabel, { color: t.textSecondary }]}>Net worth</Text>
        <Text style={[styles.heroAmount, { color: t.text }]}>{formatMoney(0)}</Text>
        <Text style={[styles.heroHint, { color: t.textSecondary }]}>
          Across all your accounts
        </Text>
      </Card>

      {/* Empty state — an invitation to act. */}
      <Card style={styles.empty}>
        <View style={[styles.emptyIcon, { backgroundColor: t.accentMuted }]}>
          <Wallet color={t.accent} size={26} />
        </View>
        <Text style={[styles.emptyTitle, { color: t.text }]}>Add your first account</Text>
        <Text style={[styles.emptyBody, { color: t.textSecondary }]}>
          Bank, cash, UPI wallet, or credit card — track them all side by side.
        </Text>
        <View style={[styles.cta, { borderColor: t.border }]}>
          <Plus color={t.accent} size={18} />
          <Text style={[styles.ctaText, { color: t.accent }]}>Coming in Phase 1</Text>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hello: { paddingHorizontal: Spacing.half, gap: 2, marginBottom: Spacing.one },
  greeting: { fontSize: 16 },
  name: { fontSize: 30, fontWeight: '700' },
  hero: { gap: Spacing.one },
  heroLabel: { fontSize: 14, fontWeight: '600' },
  heroAmount: { fontSize: 44, fontWeight: '700', fontVariant: ['tabular-nums'], letterSpacing: -0.5 },
  heroHint: { fontSize: 13 },
  empty: { alignItems: 'center', gap: Spacing.two, paddingVertical: Spacing.five },
  emptyIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.one,
  },
  emptyTitle: { fontSize: 18, fontWeight: '700' },
  emptyBody: { fontSize: 14, textAlign: 'center', lineHeight: 20, maxWidth: 260 },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    marginTop: Spacing.two,
  },
  ctaText: { fontWeight: '600', fontSize: 14 },
});
