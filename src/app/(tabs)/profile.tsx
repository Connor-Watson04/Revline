import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { colors, fontSize, radius, spacing } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { getUser, type UserProfile } from "@/api/users";
import MyCarBlock from "@/components/Profile/MyCarBlock";
import ProfilePosts from "@/components/Profile/ProfilePosts";

export default function ProfileScreen() {
    const { user } = useAuth();                                    // who's logged in
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    // Runs when the screen opens, and again if the logged-in user changes
    useEffect(() => {
        if (!user) return;

        getUser(user.username).then((result) => {
            setProfile(result);
            setLoading(false);
        });
    }, [user]);

    return (
        <ScrollView
            style={{ flex: 1, backgroundColor: colors.background }}
            contentContainerStyle={{ padding: spacing.lg, gap: spacing.sm }}
        >
            {loading ? (
                <ActivityIndicator color={colors.accent} />
            ) : (
                    <View>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.lg, marginBottom: spacing.lg }}>
                            <View
                                style={{
                                    width: 64,
                                    height: 64,
                                    borderRadius: radius.full,
                                    backgroundColor: colors.surfaceRaised,
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}
                            >
                                <Text style={{ color: colors.text, fontSize: fontSize.title, fontWeight: "700" }}>
                                    {profile?.initials ?? user?.username.slice(0, 2).toUpperCase()}
                                </Text>
                            </View>
                            <View style={{ flex: 1, gap: spacing.xs }}>
                                <Text style={{ color: colors.text, fontSize: fontSize.body, fontWeight: "700" }}>
                                    {profile?.username ?? user?.username}
                                </Text>
                                {profile?.location ? (
                                    <Text style={{ color: colors.textMuted, fontSize: fontSize.caption }}>{profile.location}</Text>
                                ) : null}
                                </View>
                        </View>
                        <View style={{marginVertical: spacing.xl}}>
                            <MyCarBlock />
                        </View>
                        <View>
                            <ProfilePosts />
                        </View>
                    </View>
            )}
        </ScrollView>
    );
}
