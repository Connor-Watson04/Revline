
import { colors, fontSize, fontWeight, radius, spacing } from "@/constants/theme";
import { TextInput, View, Text, type TextInputProps } from "react-native";

// The input types this component understands (our own names, like HTML's type="...")
type InputType = 'text' | 'email' | 'password' | 'number' | 'tel';

type InputProps = {
    placeHolder?: string;
    label?: string;
    type?: InputType;
    actionText?: string;
}

// The real TextInput props that each type turns into
const typeSettings: Record<InputType, TextInputProps> = {
    text: {},
    email: { inputMode: 'email', autoCapitalize: 'none', autoCorrect: false, autoComplete: 'email' },
    password: { secureTextEntry: true, autoCapitalize: 'none', autoCorrect: false, autoComplete: 'current-password' },
    number: { inputMode: 'numeric' },
    tel: { inputMode: 'tel', autoComplete: 'tel' },
};

export default function Input({placeHolder, label, type = 'text', actionText}: InputProps) {
    return (
        <View style={{gap: spacing.sm}}>
            <Text style={{color: colors.text, fontWeight: fontWeight.semibold, fontSize: fontSize.body}}>{label}</Text>
            <TextInput
                placeholder={placeHolder}
                placeholderTextColor={colors.textMuted}
                {...typeSettings[type]}
                style={{
                    height: 48,
                    paddingHorizontal: spacing.lg,
                    backgroundColor: colors.surface,
                    borderWidth: 1,
                    borderColor: colors.borderStrong,
                    borderRadius: radius.sm,
                    color: colors.text,
                    fontSize: fontSize.body,
                }}
            />
            <Text style={{alignSelf: 'flex-end', color: colors.accent}}>{actionText}</Text>
        </View>
    )
}
