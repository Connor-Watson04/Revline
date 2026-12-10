import { colors, fontSize, radius, spacing } from "@/constants/theme";
import { View, Text } from "react-native";
import { ReactNode } from "react";
import Animated from "react-native-reanimated";
import { SymbolView } from "expo-symbols";
import { pulseAnimation } from "@/components/Reusable/LoadingImage";

type PostProps = {
  initials?: string;
  name?: string;
  location?: string;
  handle?: string;     // new: shown instead of the location for Mastodon posts
  time?: string;       // new: "2h"
  loading?: boolean;
};

type PostContainerProps = PostProps & {
  children: ReactNode;
  footer?: ReactNode;  // new: a second slot, under the image
};

export default function PostContainer({ initials, name, location, handle, time, loading, children, footer }: PostContainerProps) {
  return (
    <View style={{ padding: spacing.md }}>
      <PostHeader initials={initials} name={name} location={location} handle={handle} time={time} loading={loading} />
      <PostBody>{children}</PostBody>
      {footer}
    </View>
  );
}

function PostHeader({ initials, name, location, handle, time, loading }: PostProps) {
  if (loading) {
    return (
      <Animated.View style={[pulseAnimation, { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.sm }]}>
        <View style={{ width: 44, height: 44, borderRadius: radius.full, backgroundColor: colors.surfaceRaised }} />
        <View style={{ gap: 6 }}>
          <View style={{ width: 120, height: 16, borderRadius: radius.xs, backgroundColor: colors.surfaceRaised }} />
          <View style={{ width: 90, height: 12, borderRadius: radius.xs, backgroundColor: colors.surfaceRaised }} />
        </View>
      </Animated.View>
    );
  }

  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.sm }}>
      <View style={{ width: 44, height: 44, borderRadius: radius.full, backgroundColor: colors.surfaceRaised, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: colors.text, fontSize: fontSize.caption, fontWeight: "700" }}>{initials}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ color: colors.text, fontSize: fontSize.body, fontWeight: "700" }} numberOfLines={1}>{name}</Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xs }}>
          <SymbolView
            name={handle
              ? { ios: "at", android: "alternate_email", web: "alternate_email" }
              : { ios: "mappin", android: "location_on", web: "location_on" }}
            tintColor={colors.textMuted}
            size={14}
          />
          <Text style={{ color: colors.textMuted, fontSize: fontSize.caption, flexShrink: 1 }} numberOfLines={1}>{handle ?? location}</Text>
        </View>
      </View>
      {time ? <Text style={{ color: colors.textMuted, fontSize: fontSize.caption }}>{time}</Text> : null}
      <SymbolView name={{ ios: "ellipsis", android: "more_horiz", web: "more_horiz" }} tintColor={colors.text} size={20} />
    </View>
  );
}

function PostBody({ children }: { children: ReactNode }) {
  return (
    <View style={{ width: "100%", aspectRatio: 3 / 2, borderRadius: radius.md, overflow: "hidden" }}>
      {children}
    </View>
  );
}
