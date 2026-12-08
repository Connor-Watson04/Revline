import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fontSize, fontWeight, spacing } from '@/constants/theme';
import { RevlineLogo } from '@/components/revline-logo';
import Input from '@/components/Input';
import Button from '@/components/Button';

export default function LoginScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.xl, paddingTop: spacing.lg }}>
      <RevlineLogo width={185} />
      <LoginTitle />
      <LoginForm />
      <Text style={{marginTop: spacing.sm, alignSelf: 'center', color: colors.text, fontSize: fontSize.caption}}>New to Revline? <Text style={{color: colors.accent}}>Sign up</Text></Text>
    </SafeAreaView>
  );
}
 function LoginTitle() {
  return (
    <View style={{ marginTop: 46, gap: spacing.xs }}>
      <Text style={{ color: colors.text, fontSize: fontSize.heading, fontWeight: fontWeight.bold }}>Welcome</Text>
      <Text style={{ color: colors.textMuted, fontSize: fontSize.body }}>Log in to your garage.</Text>
    </View>
  )
 }

function LoginForm() {
  return (
    <View style={{ marginTop: spacing.xxl, gap: spacing.xl }}>
      <Input type='email' placeHolder='you@example.com' label='Email'/>  
      <Input type='password' placeHolder='Enter your password' label='Password' actionText='Forgot Password?' />  
      <Button title='Log in' type='Primary' onPress={submitForm}></Button>
    </View>
   )
}
 
function submitForm() {
  
}
