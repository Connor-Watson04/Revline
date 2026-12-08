
import { useState } from "react";
import { colors, fontSize, fontWeight, radius, spacing } from "@/constants/theme";
import { Pressable, TextInput, View, Text, type TextInputProps } from "react-native";
import { SymbolView } from "expo-symbols";

import type { InputType } from "@/validation/input-rules";

type InputProps = {
    placeHolder?: string;
    label?: string;
    type?: InputType;
    actionText?: string;
    value: string;
    onChangeText: (text: string) => void;
    error?: string;
}

const typeSettings: Record<InputType, TextInputProps> = {
    text: {},
    username: { autoCapitalize: 'none', autoCorrect: false, autoComplete: 'username' },
    email: { inputMode: 'email', autoCapitalize: 'none', autoCorrect: false, autoComplete: 'email' },
    password: { secureTextEntry: true, autoCapitalize: 'none', autoCorrect: false, autoComplete: 'current-password' },
    newPassword: { secureTextEntry: true, autoCapitalize: 'none', autoCorrect: false, autoComplete: 'new-password' },
    number: { inputMode: 'numeric' },
    tel: { inputMode: 'tel', autoComplete: 'tel' },
};

export default function Input({placeHolder, label, type = 'text', actionText, value, onChangeText, error}: InputProps) {
    // Password boxes get an eye button; this remembers whether the password is showing
    const isPassword = type === 'password' || type === 'newPassword';
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={{gap: spacing.sm}}>
            <Text style={{color: colors.text, fontWeight: fontWeight.semibold, fontSize: fontSize.body}}>{label}</Text>

            {/* The outline is on this row, so the eye can sit inside the box next to the text */}
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.sm,
                    height: 48,
                    paddingHorizontal: spacing.lg,
                    backgroundColor: colors.surface,
                    borderWidth: 1,
                    borderColor: error ? colors.danger : colors.borderStrong,
                    borderRadius: radius.sm,
                }}
            >
                <TextInput
                    placeholder={placeHolder}
                    placeholderTextColor={colors.textMuted}
                    {...typeSettings[type]}
                    secureTextEntry={isPassword && !showPassword}   // dots, unless the eye has been tapped
                    value={value}
                    onChangeText={onChangeText}
                    style={{
                        flex: 1,               // fill the row, leaving room for the eye
                        height: '100%',
                        color: colors.text,
                        fontSize: fontSize.body,
                    }}
                />

                {isPassword ? (
                    <Pressable
                        onPress={() => setShowPassword(!showPassword)}
                        hitSlop={12}
                        accessibilityRole="button"
                        accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                    >
                        <SymbolView
                            name={showPassword
                                ? { ios: 'eye.slash', android: 'visibility_off', web: 'visibility_off' }
                                : { ios: 'eye', android: 'visibility', web: 'visibility' }}
                            tintColor={colors.text}
                            size={22}
                        />
                    </Pressable>
                ) : null}
            </View>

            {/* if error display error text, if actionText display actionText*/}
            {error ? <Text style={{color: colors.danger, fontSize: fontSize.caption}}>{error}</Text> : null}
            {actionText ? <Text style={{alignSelf: 'flex-end', color: colors.accent}}>{actionText}</Text> : null}
        </View>
    )
}
