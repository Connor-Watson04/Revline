import { colors, fontSize, fontWeight, radius } from "@/constants/theme";
import { Pressable, Text, type TextStyle, type ViewStyle } from "react-native";

type ButtonType = "Primary" | "Secondary" | "Tertiary" | "Invert";

type ButtonLook = { box: ViewStyle; label: TextStyle };
type ButtonProps = {
    title: string;
    onPress: () => void;
    type?: ButtonType;
}

const typeStyles: Record<ButtonType, ButtonLook> = {
    Primary: {
        box: { backgroundColor: colors.accent },        
        label: { color: colors.onAccent, fontSize: fontSize.body, fontWeight: fontWeight.bold },
    },
    Secondary: {
        box: { borderWidth: 1, borderColor: colors.borderStrong },   
        label: { color: colors.text, fontSize: fontSize.body, fontWeight: fontWeight.bold },
    },
    Tertiary: {
        box: {},                                          
        label: { color: colors.accent },
    },
    Invert: {
        box: { backgroundColor: colors.background },
        label: {color: colors.accent, fontSize: fontSize.body, fontWeight: fontWeight.regular}
    }
};

export default function Button({ title, onPress, type = "Primary" }: ButtonProps) {
    const look = typeStyles[type]; 

    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                { height: 52, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
                look.box,                                                                                 
                pressed && { opacity: 0.8 },                                                              
            ]}
        >
            <Text style={[look.label]}>{title}</Text>
        </Pressable>
    )
}