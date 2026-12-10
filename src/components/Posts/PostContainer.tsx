import { colors, fontSize, radius, spacing } from "@/constants/theme";
import { View, Text } from "react-native";
import { ReactNode } from "react";
import Animated from "react-native-reanimated";
import { pulseAnimation } from "@/components/Reusable/LoadingImage";

type PostProps = {
  initials?: string;
  name?: string;
  location?: string;
  loading?: boolean;
};

type PostContainerProps = PostProps & {   // & = "PostProps plus these extra fields"
  children: ReactNode;
};

export default function PostContainer({ initials, name, location, loading, children }: PostContainerProps) {
  return (
    <View style={{ padding: spacing.md }}>
      <PostHeader initials={initials} name={name} location={location} loading={loading} />
      <PostBody>{children}</PostBody>
    </View>
  );
}

function PostHeader({ initials, name, location, loading }: PostProps) {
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
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: radius.full,
            backgroundColor: colors.surfaceRaised,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ color: colors.text, fontSize: fontSize.caption, fontWeight: "700" }}>{initials}</Text>
        </View>
        <View>
            <Text style={{ color: colors.text, fontSize: fontSize.body, fontWeight: "700" }}>{name}</Text>
            <Text style={{ color: colors.textMuted, fontSize: fontSize.caption }}>{location}</Text>
        </View>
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
