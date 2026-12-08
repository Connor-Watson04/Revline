
import { colors, fontSize, fontWeight, radius, spacing } from "@/constants/theme";
import { TextInput, View, Text, type TextInputProps } from "react-native";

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
    email: { inputMode: 'email', autoCapitalize: 'none', autoCorrect: false, autoComplete: 'email' },
    password: { secureTextEntry: true, autoCapitalize: 'none', autoCorrect: false, autoComplete: 'current-password' },
    number: { inputMode: 'numeric' },
    tel: { inputMode: 'tel', autoComplete: 'tel' },
};

export default function Input({placeHolder, label, type = 'text', actionText, value, onChangeText, error}: InputProps) {
    return (
        <View style={{gap: spacing.sm}}>
            <Text style={{color: colors.text, fontWeight: fontWeight.semibold, fontSize: fontSize.body}}>{label}</Text>
            <TextInput
                placeholder={placeHolder}
                placeholderTextColor={colors.textMuted}
                {...typeSettings[type]}
                value={value}
                onChangeText={onChangeText}
                style={{
                    height: 48,
                    paddingHorizontal: spacing.lg,
                    backgroundColor: colors.surface,
                    borderWidth: 1,
                    borderColor: error ? colors.danger : colors.borderStrong,
                    borderRadius: radius.sm,
                    color: colors.text,
                    fontSize: fontSize.body,
                }}
            />
            {/* if error display error text, if actionText display actionText*/}
            {error ? <Text style={{color: colors.danger, fontSize: fontSize.caption}}>{error}</Text> : null}
            {actionText ? <Text style={{alignSelf: 'flex-end', color: colors.accent}}>{actionText}</Text> : null}
        </View>
    )
}
