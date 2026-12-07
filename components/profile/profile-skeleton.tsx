import { View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SquircleView } from "expo-squircle-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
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
            <SkeletonBlock width="100%" height={180} radius={0} />

            <View
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 180,
                    zIndex: 1,
                    pointerEvents: "none",
                    alignItems: "center",
                    justifyContent: "flex-end",
                }}
            >
                <LinearGradient
                    colors={["transparent", "#161718"]}
                    style={{
                        position: "absolute",
                        height: 120,
                        width: "100%",
                        pointerEvents: "none",
                    }}
                />
            </View>

            <View
                style={{
                    paddingHorizontal: 16,
                    marginTop: -48,
                    gap: 12,
                    zIndex: 2,
                    flexDirection: "row",
                }}
            >
                <View style={{ flex: 1, gap: 4 }}>
                    <SkeletonBlock width={180} height={24} radius={10} />
                    <SkeletonBlock width={110} height={16} radius={8} />
                    <View style={{ flexDirection: "row", gap: 8, marginTop: 4, marginBottom: 8 }}>
                        <SkeletonBlock width={64} height={14} radius={8} />
                        <SkeletonBlock width={64} height={14} radius={8} />
                        <SkeletonBlock width={64} height={14} radius={8} />
                    </View>
                    <SkeletonBlock width={124} height={48} radius={9999} />
                </View>
                <SquircleView
                    cornerSmoothing={100}
                    style={{
                        alignSelf: "flex-start",
                        borderRadius: 40,
                        backgroundColor: "#161718",
                    }}
                >
                    <SkeletonBlock width={96} height={96} radius={36} />
                </SquircleView>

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
        </View>
    );
}
