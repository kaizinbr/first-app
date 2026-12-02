import TextDefault from "@/components/core/text-core";
import api from "@/lib/api";
import { Palette, UserProfile } from "@/lib/types";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import Animated from "react-native-reanimated";
import type { ColorThiefColorData } from "expo-color-thief-native";

import PlayingOnLastFM from "@/components/profile/last-fm-card";
import ProfileHeaderBG from "@/components/profile/profile-header-bg";
import { VerifiedCheckIcon } from "@solar-icons/react-native/bold/verified-check";
import {
    Pressable,
    StyleSheet,
    Text,
    View,
    ActivityIndicator,
} from "react-native";
import ProfileImage from "@/components/profile/profile-image";

import {
    useUser,
    useUserWishlist,
    useUserFollowers,
    useUserFollowings,
    useUserReviewcount,
    useUserFollowCheck,
} from "@/lib/queries/user";

import { authClient } from "@/lib/auth-client";

export default function FollowBtn({
    data,
}: {
    data: UserProfile;
}) {
    const [isFollowing, setIsFollowing] = useState(false);

    const {
        data: followCheckData,
        refetch: refetchFollowCheck,
        isLoading: isFollowCheckLoading,
        isFetching: isFollowCheckFetching,
    } = useUserFollowCheck(data.id);

    useEffect(() => {
        const followDoubleCheck = async () => {
            if (followCheckData) {
                setIsFollowing(followCheckData.isFollowing);
            }
        };

        followDoubleCheck();
    }, [followCheckData, refetchFollowCheck, isFollowing]);

    async function handleFollowToggle() {
        // Lógica para seguir ou deixar de seguir o usuário
        if (isFollowing) {
            const response = await api.post(`/users/${data.id}/relation`, {
                ACTION: "UNFOLLOW",
            });
            console.log("Deixar de seguir", response.data);
            refetchFollowCheck();
        } else {
            // Lógica para seguir
            const response = await api.post(`/users/${data.id}/relation`, {
                ACTION: "FOLLOW",
            });
            console.log("Seguir", response.data);
            refetchFollowCheck();
        }
    }

    return (
        <Pressable
            style={[
                styles.followBtn,
                {
                    backgroundColor: isFollowing ? "transparent" : "#8065ef",
                },
            ]}
            onPress={handleFollowToggle}
        >
            {isFollowCheckFetching ? (
                <ActivityIndicator size={16} color="#eee" />
            ) : (
                <TextDefault
                    style={{
                        color: "#eee",
                        fontWeight: "bold",
                    }}
                >
                    {isFollowing ? "Seguindo" : "Seguir"}
                </TextDefault>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    scene: {
        overflow: "hidden",
        position: "relative",
        zIndex: 99,
    },
    header: {
        padding: 16,
        paddingTop: 112,
        paddingBottom: 32,
        width: "100%",
        alignItems: "center",
    },
    gradientContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 0, // Fica atrás do ScrollView
    },
    blob: {
        // position: "absolute",
        borderRadius: 9999,
    },
    wrapper: {
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        flexDirection: "column",
        marginBottom: 28,
    },
    textDefault: {
        color: "#eee", // A cor clara para o seu modo escuro
        fontSize: 14,
    },
    name: {
        fontWeight: "bold",
        color: "#eee",
        fontSize: 18,
        alignItems: "center",
        flexDirection: "row",
        gap: 4,
    },
    username: {
        color: "#b9b9b9",
        fontSize: 14,
        marginTop: 4,
    },
    pronouns: {
        color: "#929292",
        fontSize: 12,
        marginTop: 4,
        position: "absolute",
        bottom: -20,
        zIndex: 10,
        backgroundColor: "#8065ef",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    pronounstext: {
        color: "#eee",
        fontSize: 12,
        fontWeight: "bold",
    },
    avatar: {
        backgroundColor: "#bbb",
    },
    followBtn: {
        marginTop: 16,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 9999,
        borderWidth: 1,
        borderColor: "#8065ef",
    },

    lastWrapper: {
        marginTop: 12,
        backgroundColor: "rgba(128, 101, 239, 0.2)",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    lastUsername: {
        color: "#eee",
        fontSize: 12,
    },
    skeletonText: {
        width: 64,
        height: 14,
        backgroundColor: "#333",
        borderRadius: 4,
    },
    skeletonBtn: {
        marginTop: 16,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 9999,
        borderWidth: 1,
        backgroundColor: "#8065ef",
    },
});
