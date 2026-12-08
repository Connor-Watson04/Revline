import { Text, View } from 'react-native';
import { colors } from '@/constants/theme';

export default function LoginScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
      <Text style={{ color: colors.text }}>Login</Text>
    </View>
  );
}