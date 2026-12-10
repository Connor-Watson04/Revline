import { colors, fontSize, fontWeight, radius, spacing } from "@/constants/theme";
import { Pressable, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { SymbolView } from "expo-symbols";
import LoadingImage, { pulseAnimation } from "../Reusable/LoadingImage";
import { Link } from "expo-router";

export default function MyCarBlock() {
    return (
        <View style={{ borderRadius: radius.md, backgroundColor: colors.surface, padding: spacing.md }}>
            <Link href="/garage" asChild>
                <Pressable style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.md }}>
                    <Text style={{ color: colors.text, fontSize: fontSize.body, fontWeight: fontWeight.semibold }}>My Car</Text>
                    <SymbolView
                        name={{ ios: "chevron.right", android: "chevron_right", web: "chevron_right" }}
                        tintColor={colors.text}
                        size={20}
                    />
                </Pressable>
            </Link>
            <View style={{ width: "100%", aspectRatio: 3 / 2 }}>
                <LoadingImage />
            </View>
            <Animated.View style={[pulseAnimation, { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginTop: spacing.md }]}>
                <View style={{ width: 240, height: 34, borderRadius: radius.sm, backgroundColor: colors.surfaceRaised }} />
            </Animated.View>
        </View>
    )
}
