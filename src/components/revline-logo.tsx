import { Image } from "expo-image";

export function RevlineLogo({ width = 220 }: { width?: number }) {
    return (
        <Image
            source={require('@/assets/images/revline-logo.png')}
            style={{ width, aspectRatio: 1939 / 202 }}
            contentFit="contain"
            accessibilityLabel="REVLINE"
        />
    );
}