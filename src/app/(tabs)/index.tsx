import { StyleSheet, View } from 'react-native';
import { colors, fontSize, spacing } from '@/constants/theme';

export default function Index() {
  return (
    <View style={styles.screen}>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  title: { color: colors.text, fontSize: fontSize.wordmark },
});
