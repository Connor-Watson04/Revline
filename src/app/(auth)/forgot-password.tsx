import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { colors, fontSize, fontWeight, spacing } from '@/constants/theme';
import { RevlineLogo } from '@/components/revline-logo';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { validateInput } from '@/validation/input-rules';

export default function forgottenPassword() {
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
          <ForgotTitle />
          <ForgotForm />
          {/* Button has no style prop, so this View adds the gap above it */}
          <View style={{ marginTop: spacing.lg }}>
            <Button title='Back to log in' type='Invert' onPress={() => router.dismissTo('/login')} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}


 function ForgotTitle() {
  return (
    <View style={{ marginTop: 46, gap: spacing.xs }}>
      <Text style={{ color: colors.text, fontSize: fontSize.heading, fontWeight: fontWeight.bold }}>Forgot Password</Text>
      <Text style={{ color: colors.textMuted, fontSize: fontSize.body }}>Enter your email, if you have an account you should recieve a reset link.</Text>
    </View>
  )
 }

function ForgotForm() {
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');

     function submitForm() {
    const newEmailError = validateInput('email', email);
    setEmailError(newEmailError);

    if (newEmailError) return;
  }

    return (
        <View style={{ marginTop: spacing.xxl, gap: spacing.xl }}>
            <Input type='email' placeHolder='you@example.com' label='Email' value={email} onChangeText={setEmail} error={emailError} />
            <Button title='Send reset link' type='Primary' onPress={submitForm} />
        </View>     
     )
 }