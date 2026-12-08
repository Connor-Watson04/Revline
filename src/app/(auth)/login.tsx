import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { colors, fontSize, fontWeight, spacing } from '@/constants/theme';
import { RevlineLogo } from '@/components/revline-logo';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { validateInput } from '@/validation/input-rules';
import { useAuth } from '@/context/auth-context';

export default function LoginScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* padding: pushes the content up above the keyboard (needed on iOS and Android) */}
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        {/* ScrollView: if it still doesn't fit, you can scroll to the button */}
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.xl }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <RevlineLogo width={185} />
          <LoginTitle />
          <LoginForm />
          <Text style={{marginTop: spacing.md, alignSelf: 'center', color: colors.text, fontSize: fontSize.caption}}>
            New to Revline?{' '}
            <Link href="/signup" style={{color: colors.accent}}>Sign up</Link>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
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
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const { signIn } = useAuth();

  function submitForm() {
    const newEmailError = validateInput('email', email);
    const newPasswordError = validateInput('password', password);
    setEmailError(newEmailError);
    setPasswordError(newPasswordError);

    if (newEmailError || newPasswordError) return;

    const loggedIn = signIn(email, password);
    if (!loggedIn) {
      setPasswordError('Email or password is incorrect');
    }
  }

  return (
    <View style={{ marginTop: spacing.xxl, gap: spacing.xl }}>
      <Input type='email' placeHolder='you@example.com' label='Email'
        value={email} onChangeText={setEmail} error={emailError} />
      <Input type='password' placeHolder='Enter your password' label='Password' actionLink='/forgot-password' actionText='Forgot Password?'
        value={password} onChangeText={setPassword} error={passwordError} />
      <Button title='Log in' type='Primary' onPress={submitForm} />
    </View>
   )
}
