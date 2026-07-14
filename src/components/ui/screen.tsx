import { ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  title?: string;
  action?: React.ReactNode;
  scroll?: boolean;
  contentStyle?: ViewStyle;
  children: React.ReactNode;
};

export function Screen({ title, action, scroll = true, contentStyle, children }: Props) {
  const t = useTheme();
  const Body = scroll ? ScrollView : View;
  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: t.background }]}>
      {title ? (
        <View style={styles.header}>
          <Text style={[styles.title, { color: t.text }]}>{title}</Text>
          {action}
        </View>
      ) : null}
      <Body
        style={styles.flex}
        contentContainerStyle={scroll ? [styles.content, contentStyle] : undefined}>
        {scroll ? children : <View style={[styles.content, contentStyle]}>{children}</View>}
      </Body>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.three,
  },
  title: { fontSize: 30, fontWeight: '700' },
  content: {
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.six,
    gap: Spacing.three,
  },
});
