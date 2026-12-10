import { radius } from "@/constants/theme";
import { Image, StyleProp, ViewStyle } from "react-native";
import Animated, { css } from "react-native-reanimated";

// Same as Tailwind's animate-pulse: fade to half opacity and back, every 2 seconds, forever
const pulse = css.keyframes({
  "0%": { opacity: 1 },
  "50%": { opacity: 0.5 },
  "100%": { opacity: 1 },
});

// Exported so other loading states (like the post header skeleton) pulse in exactly the same way
export const pulseAnimation = {
  animationName: pulse,
  animationDuration: "2s",
  animationIterationCount: "infinite",
  animationTimingFunction: "ease-in-out",
} as const;

type LoadingImageProps = {
  style?: StyleProp<ViewStyle>;   // optional extra styles, e.g. a size or rounded corners
};

// A pulsing placeholder image. It fills whatever box you put it in.
export default function LoadingImage({ style }: LoadingImageProps) {
  return (
    <Animated.View style={[pulseAnimation, { width: "100%", height: "100%"}, style]}>
      <Image
        source={require("@/assets/images/revline-placeholder.png")}
        style={{ width: "100%", height: "100%", borderRadius: radius.md }}
      />
    </Animated.View>
  );
}
