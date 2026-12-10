import { colors, fontSize, radius, spacing } from "@/constants/theme";
import { View, Text } from "react-native";
import { ReactNode } from "react";
import Animated, { css } from "react-native-reanimated";

type PostProps = {
  initials?: string;
  name?: string;
  location?: string;
  loading?: boolean;
};

type PostContainerProps = PostProps & {   // & = "PostProps plus these extra fields"
  children: ReactNode;
};

// Same as Tailwind's animate-pulse: fade to half opacity and back, every 2 seconds, forever
const pulse = css.keyframes({
  "0%": { opacity: 1 },
  "50%": { opacity: 0.5 },
  "100%": { opacity: 1 },
});

const pulseAnimation = {
  animationName: pulse,
  animationDuration: "2s",
  animationIterationCount: "infinite",
  animationTimingFunction: "ease-in-out",
} as const;

export default function PostContainer({ initials, name, location, loading, children }: PostContainerProps) {
  return (
    <View style={{ padding: spacing.md }}>
      <PostHeader initials={initials} name={name} location={location} loading={loading} />
      <PostBody loading={loading}>{children}</PostBody>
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

function PostBody({ children, loading }: { children: ReactNode; loading?: boolean }) {
  return (
    <View style={{ width: "100%", aspectRatio: 3 / 2, borderRadius: radius.md, overflow: "hidden" }}>
      {loading ? <Animated.View style={[pulseAnimation, { flex: 1 }]}>{children}</Animated.View> : children}
    </View>
  );
}
