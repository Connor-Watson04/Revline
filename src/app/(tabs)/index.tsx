import { ScrollView, StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '@/constants/theme';
import LoadingPost from '@/components/Posts/LoadingPost';

export default function Index() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {[1, 2, 3].map((n) => (
        <LoadingPost key={n} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  title: { color: colors.text, fontSize: fontSize.wordmark },
});
