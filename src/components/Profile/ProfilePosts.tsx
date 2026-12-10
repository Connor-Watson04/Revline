import { colors, fontSize, fontWeight, spacing } from "@/constants/theme";
import { Text, View } from "react-native";
import LoadingImage from "../Reusable/LoadingImage";

export default function ProfilePosts() {
    return (
        <View>
            <View style={{ borderBottomWidth: 1, borderBottomColor: colors.border, marginTop: spacing.lg }}>
                <View style={{ alignSelf: "flex-start", paddingBottom: spacing.sm }}>
                    <Text style={{ fontSize: fontSize.wordmark, color: colors.text, fontWeight: fontWeight.bold }}>Posts</Text>
                </View>
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: spacing.sm, marginTop: spacing.md }}>
                {[1, 2, 3, 4].map((n) => (
                    <View key={n} style={{ width: "48.5%", aspectRatio: 3 / 2 }}>
                        <LoadingImage />
                    </View>
                ))}
            </View>
        </View>
    )
}
