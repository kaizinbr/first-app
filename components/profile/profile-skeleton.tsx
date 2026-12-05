import { View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SquircleView } from "expo-squircle-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import GlassButton from "@/components/profile/glass-button";
import SkeletonBlock from "@/components/profile/skeleton-block";

export default function ProfileSkeleton({
    itsUser = false,
}: {
    itsUser?: boolean;
}) {
    const insets = useSafeAreaInsets();

    return (
        <View style={{ flex: 1, backgroundColor: "#161718" }}>
            <SkeletonBlock width="100%" height={200 + insets.top} radius={0} />

            <View
                style={{
                    paddingHorizontal: 16,
                    marginTop: -48,
                    gap: 12,
                }}
            >
                <SquircleView
                    cornerSmoothing={100}
                    style={{
                        alignSelf: "flex-start",
                        padding: 4,
                        borderRadius: 40,
                        backgroundColor: "#161718",
                    }}
                >
                    <SkeletonBlock width={96} height={96} radius={36} />
                </SquircleView>

                <SkeletonBlock width={180} height={24} radius={10} />
                <SkeletonBlock width={110} height={16} radius={8} />
                <SkeletonBlock width="90%" height={14} radius={8} />
                <SkeletonBlock width="65%" height={14} radius={8} />

                <View style={{ flexDirection: "row", gap: 12, marginTop: 4 }}>
                    <SkeletonBlock width={80} height={40} radius={16} />
                    <SkeletonBlock width={80} height={40} radius={16} />
                    <SkeletonBlock width={80} height={40} radius={16} />
                </View>
            </View>

            <View
                style={{
                    flexDirection: "row",
                    gap: 8,
                    paddingHorizontal: 16,
                    marginTop: 24,
                }}
            >
                <SkeletonBlock width={72} height={36} radius={16} />
                <SkeletonBlock width={72} height={36} radius={16} />
                <SkeletonBlock width={72} height={36} radius={16} />
                <SkeletonBlock width={96} height={36} radius={16} />
            </View>

            <View style={{ paddingHorizontal: 16, marginTop: 16, gap: 12 }}>
                <SkeletonBlock width="100%" height={120} radius={24} />
                <SkeletonBlock width="100%" height={120} radius={24} />
            </View>

            <View
                style={{
                    position: "absolute",
                    top: insets.top + 8,
                    left: 16,
                    right: 16,
                    flexDirection: "row",
                    justifyContent: "space-between",
                }}
            >
                {itsUser ? (
                    <View />
                ) : (
                    <GlassButton
                        onPress={() =>
                            router.canGoBack()
                                ? router.back()
                                : router.replace("/")
                        }
                    >
                        <Ionicons
                            name="chevron-back"
                            size={22}
                            color="#eeeeee"
                        />
                    </GlassButton>
                )}
                <GlassButton>
                    <Ionicons
                        name="ellipsis-horizontal"
                        size={20}
                        color="#eeeeee"
                    />
                </GlassButton>
            </View>
        </View>
    );
}