import { StyleSheet, Text, View } from 'react-native';
import { Receipt } from 'lucide-react-native';

import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function Transactions() {
  const t = useTheme();
  return (
    <Screen title="Activity">
      <Card style={styles.empty}>
        <View style={[styles.icon, { backgroundColor: t.accentMuted }]}>
          <Receipt color={t.accent} size={26} />
        </View>
        <Text style={[styles.title, { color: t.text }]}>No transactions yet</Text>
        <Text style={[styles.body, { color: t.textSecondary }]}>
          Once you add accounts, every expense, income, and transfer shows up here.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: { alignItems: 'center', gap: Spacing.two, paddingVertical: Spacing.five },
  icon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '700' },
  body: { fontSize: 14, textAlign: 'center', lineHeight: 20, maxWidth: 260 },
});
