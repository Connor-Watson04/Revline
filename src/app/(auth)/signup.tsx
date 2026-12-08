import { useState } from 'react';
import { Link } from 'expo-router';
import { KeyboardAvoidingView, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fontSize, fontWeight, spacing } from '@/constants/theme';
import { RevlineLogo } from '@/components/revline-logo';
import { validateInput } from '@/validation/input-rules';
import { useAuth } from '@/context/auth-context';
import Input from '@/components/Input';
import Button from '@/components/Button';


export default function SignUpScreen() {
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
          <SignUpTitle />
          <SignUpForm />
          <Text style={{marginTop: spacing.md, alignSelf: 'center', color: colors.text, fontSize: fontSize.caption}}>
            Already have an account?{' '}
            <Link dismissTo href="/login" style={{color: colors.accent}}>Log in</Link>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
 function SignUpTitle() {
  return (
    <View style={{ marginTop: 46, gap: spacing.xs }}>
      <Text style={{ color: colors.text, fontSize: fontSize.heading, fontWeight: fontWeight.bold }}>Create an account</Text>
      <Text style={{ color: colors.textMuted, fontSize: fontSize.body }}>Sign up to your garage.</Text>
    </View>
  )
 }

function SignUpForm() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [usernameError, setUsernameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const { signUp } = useAuth();

  function submitForm() {
    const newUsernameError = validateInput('username', username);
    const newEmailError = validateInput('email', email);
    const newPasswordError = validateInput('newPassword', password);

    // Confirm password has no rule of its own: it just has to match the password
    let newConfirmPasswordError = '';
    if (confirmPassword === '') {
      newConfirmPasswordError = 'Please confirm your password';
    } else if (confirmPassword !== password) {
      newConfirmPasswordError = "Passwords don't match";
    }

    setUsernameError(newUsernameError);
    setEmailError(newEmailError);
    setPasswordError(newPasswordError);
    setConfirmPasswordError(newConfirmPasswordError);

    if (newUsernameError || newEmailError || newPasswordError || newConfirmPasswordError) return;

    // Everything looks right: try to create the account (this also logs them in)
    const result = signUp(username, email, password);
    if (result === 'email-taken') {
      setEmailError('An account with this email already exists');
    } else if (result === 'username-taken') {
      setUsernameError('That username is taken');
    }
    // If it worked, the root layout notices the new user and moves to the tabs by itself
  }

  return (
    <View style={{ marginTop: spacing.xxl, gap: spacing.xl }}>
      <Input type='username' placeHolder='Choose a username' label='Username'
        value={username} onChangeText={setUsername} error={usernameError} />
      <Input type='email' placeHolder='you@example.com' label='Email'
        value={email} onChangeText={setEmail} error={emailError} />
      <Input type='newPassword' placeHolder='Enter your password' label='Password'
        value={password} onChangeText={setPassword} error={passwordError} />
      <Input type='newPassword' placeHolder='Re-enter your password' label='Confirm password'
        value={confirmPassword} onChangeText={setConfirmPassword} error={confirmPasswordError} />
      <Button title='Sign up' type='Primary' onPress={submitForm} />
    </View>
   )
}
