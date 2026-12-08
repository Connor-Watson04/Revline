import { colors, fontWeight, radius, spacing } from "@/constants/theme";
import { Pressable, Text, type TextStyle, type ViewStyle } from "react-native";

type ButtonType = "Primary" | "Secondary" | "Tertiary";

type ButtonLook = { box: ViewStyle; label: TextStyle };
type ButtonProps = {
    title: string;
    onPress: () => void;
    type?: ButtonType;
}

const typeStyles: Record<ButtonType, ButtonLook> = {
    Primary: {
        box: { backgroundColor: colors.accent },        
        label: { color: colors.onAccent },
    },
    Secondary: {
        box: { borderWidth: 1, borderColor: colors.borderStrong },   
        label: { color: colors.text },
    },
    Tertiary: {
        box: {},                                          
        label: { color: colors.accent },
    },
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
            <Text style={[{ fontSize: 20, fontWeight: fontWeight.bold}, look.label]}>{title}</Text>
        </Pressable>
    )
}