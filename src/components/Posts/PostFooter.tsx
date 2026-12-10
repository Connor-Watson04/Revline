import { colors, fontSize, spacing } from "@/constants/theme";
import { Text, View } from "react-native";
import { SymbolView } from "expo-symbols";

type PostFooterProps = { likes: number; comments: number; caption: string; tags: string[] };

export default function PostFooter({ likes, comments, caption, tags }: PostFooterProps) {
  return (
    <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.lg }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xs }}>
          <SymbolView name={{ ios: "heart", android: "favorite_border", web: "favorite_border" }} tintColor={colors.text} size={24} />
          <Text style={{ color: colors.text, fontSize: fontSize.body }}>{likes}</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xs }}>
          <SymbolView name={{ ios: "bubble.right", android: "chat_bubble_outline", web: "chat_bubble_outline" }} tintColor={colors.text} size={24} />
          <Text style={{ color: colors.text, fontSize: fontSize.body }}>{comments}</Text>
        </View>
        <SymbolView name={{ ios: "paperplane", android: "send", web: "send" }} tintColor={colors.text} size={24} />
        <View style={{ flex: 1 }} />
        <SymbolView name={{ ios: "bookmark", android: "bookmark_border", web: "bookmark_border" }} tintColor={colors.text} size={24} />
      </View>
      {caption ? <Text style={{ color: colors.text, fontSize: fontSize.body }} numberOfLines={3}>{caption}</Text> : null}
      {tags.length > 0 ? (
        <Text style={{ color: colors.accent, fontSize: fontSize.body }}>
          {tags.slice(0, 4).map((tag) => `#${tag}`).join(" ")}
        </Text>
      ) : null}
    </View>
  );
}
