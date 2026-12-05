import TextDefault from "@/components/core/text-core";
import api from "@/lib/api";
import { UserProfile } from "@/lib/types";
import type { ColorThiefColorData } from "expo-color-thief-native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import Animated from "react-native-reanimated";

import BannerBg from "@/components/profile/header/banner-bg";
import PlayingOnLastFM from "@/components/profile/header/last-fm-card";
import ProfileImage from "@/components/profile/profile-image";
import { VerifiedCheckIcon } from "@solar-icons/react-native/bold/verified-check";
import {
    Pressable,
    StyleSheet,
    View
} from "react-native";

import {
    useUserFollowCheck,
    useUserFollowers,
    useUserFollowings,
    useUserReviewcount
} from "@/lib/queries/user";

import FollowBtn from "@/components/profile/follow.btn";
import { authClient } from "@/lib/auth-client";
import FavoriteAlbums from "@/components/profile/header/favorites";

export default function ProfileHeader({
    data,
    itsUser,
    style,
    palette,
}: {
    data: UserProfile;
    itsUser?: boolean;
    style?: any;
    palette?: ColorThiefColorData[];
}) {
    const { data: session } = authClient.useSession();
    const router = useRouter();
    const [folowersCount, setFollowersCount] = useState(0);
    const [followingCount, setFollowingCount] = useState(0);
    const [reviewsCount, setReviewsCount] = useState(0);
    const [isFollowing, setIsFollowing] = useState(false);

    const {
        data: followersData,
        refetch: refetchFollowers,
        isPending: isFollowerPending,
    } = useUserFollowers(data.id);
    const {
        data: followingsData,
        refetch: refetchFollowings,
        isPending: isFollowingsPending,
    } = useUserFollowings(data.id);
    const {
        data: reviewCountData,
        refetch: refetchReviews,
        isPending: isReviewsPending,
    } = useUserReviewcount(data.id);
    const {
        data: followCheckData,
        refetch: refetchFollowCheck,
        isPending: isFollowCheckPending,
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

    function handleFollowToggle() {
        // Lógica para seguir ou deixar de seguir o usuário
        if (isFollowing) {
            const response = api.post(`/users/${data.id}/relation`, {
                ACTION: "UNFOLLOW",
            });
            console.log("Deixar de seguir", response);
            refetchFollowCheck();
        } else {
            // Lógica para seguir
            const response = api.post(`/users/${data.id}/relation`, {
                ACTION: "FOLLOW",
            });
            console.log("Seguir", response);
            refetchFollowCheck();
        }

        // Atualiza os contadores de seguidores e seguindo
        refetchFollowers();
        refetchFollowings();
        refetchFollowCheck();

        setIsFollowing(!isFollowing);
    }

    return (
        <Animated.View style={[styles.scene, style]}>
            <BannerBg avatar_url={data.avatar_url} banner_url={data.banner_url} palette={palette!} />

            <View style={styles.header}>
                <View
                    style={{
                        alignItems: "flex-start",
                        // backgroundColor: "orange",
                        flex: 1,
                    }}
                >
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "flex-end",
                            gap: 4,
                        }}
                    >
                        <TextDefault style={styles.name}>
                            {data.name}
                        </TextDefault>
                        {data.verified && (
                            <TextDefault>
                                <VerifiedCheckIcon size={22} color="#8065ef" />
                            </TextDefault>
                        )}
                    </View>
                    <TextDefault style={styles.username}>
                        @{data.username}
                    </TextDefault>
                    {isFollowerPending ||
                    isFollowingsPending ||
                    isReviewsPending ||
                    isFollowCheckPending ? (
                        <>
                            <View
                                style={{
                                    flexDirection: "row",
                                    gap: 16,
                                    marginTop: 12,
                                }}
                            >
                                <View style={styles.skeletonText} />
                                <View style={styles.skeletonText} />
                                <View style={styles.skeletonText} />
                            </View>
                            <View style={styles.skeletonBtn}>
                                <TextDefault
                                    style={{
                                        color: "#eee",
                                        fontWeight: "bold",
                                    }}
                                >
                                    Carregando...
                                </TextDefault>
                            </View>
                        </>
                    ) : (
                        <>
                            <View
                                style={{
                                    flexDirection: "row",
                                    gap: 16,
                                    marginTop: 12,
                                }}
                            >
                                <View style={{ flexDirection: "column" }}>
                                    <TextDefault style={styles.textDefault}>
                                        {reviewCountData.totalReviews}
                                    </TextDefault>
                                    <TextDefault style={styles.textCaption}>
                                        review
                                        {reviewCountData.totalReviews !== 1 &&
                                            "s"}
                                    </TextDefault>
                                </View>
                                <View style={{ flexDirection: "column" }}>
                                    <TextDefault style={styles.textDefault}>
                                        {followingsData.followings.length || 0}
                                    </TextDefault>
                                    <TextDefault style={styles.textCaption}>
                                        seguindo
                                    </TextDefault>
                                </View>
                                <View style={{ flexDirection: "column" }}>
                                    <TextDefault style={styles.textDefault}>
                                        {followersData.followers.length || 0}
                                    </TextDefault>
                                    <TextDefault style={styles.textCaption}>
                                        seguidor
                                        {followersData.followers.length !== 1 &&
                                            "es"}
                                    </TextDefault>
                                </View>
                            </View>
                            {itsUser ? (
                                <Pressable
                                    style={[
                                        styles.followBtn,
                                        { backgroundColor: "#8065ef" },
                                    ]}
                                    onPress={() => router.push("/edit-profile")}
                                >
                                    <TextDefault
                                        style={{
                                            color: "#eee",
                                            fontWeight: "bold",
                                        }}
                                    >
                                        Editar perfil
                                    </TextDefault>
                                </Pressable>
                            ) : (
                                <FollowBtn data={data} />
                            )}
                        </>
                    )}
                </View>
                <ProfileImage data={data} />
            </View>
            <FavoriteAlbums data={data} />
            <PlayingOnLastFM data={data} />
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    scene: {
        overflow: "hidden",
        position: "relative",
        zIndex: 99,
        paddingBottom: 8,
        // backgroundColor: "blue",
    },
    header: {
        padding: 16,
        paddingTop: 124,
        width: "100%",
        alignItems: "flex-start",
        flexDirection: "row",
        // justifyContent: "space-between",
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
    name: {
        fontWeight: "bold",
        color: "#eee",
        fontSize: 22,
        alignItems: "center",
        flexDirection: "row",
        gap: 4,
        marginTop: 4,
    },
    textDefault: {
        color: "#eee", // A cor clara para o seu modo escuro
        fontSize: 16,
        fontWeight: "bold",
    },
    textCaption: {
        color: "#b9b9b9", // A cor clara para o seu modo escuro
        fontSize: 14,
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
