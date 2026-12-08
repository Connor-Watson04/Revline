import { Image } from "expo-image";

export function RevlineLogo({ width = 220 }: { width?: number }) {
    return (
        <Image
            source={require('@/assets/images/revline-logo.png')}
            style={{ width, aspectRatio: 3 }}
            contentFit="contain"
            accessibilityLabel="REVLINE"
        />
    );
}