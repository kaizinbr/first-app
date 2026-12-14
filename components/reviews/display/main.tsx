import ConfirmModal from "@/components/core/confirm-modal";
import FixedHeader from "@/components/core/fixed-header";
import { ShareLargeBtn } from "@/components/core/share-btn";
import TextDefault from "@/components/core/text-core";
import { CommentInput } from "@/components/reviews/display/comments/comment-input";
import AlbumData, { AlbumExtraData } from "@/components/reviews/display/data";
import AlbumHeader from "@/components/reviews/display/header";
import ReviewContent from "@/components/reviews/display/review-content";
import ReviewScore from "@/components/reviews/display/score";
import Tracklist from "@/components/reviews/display/tracklist";
import { LikeButton } from "@/components/reviews/like-btn";

import { FlagIcon } from "@solar-icons/react-native/bold/flag";
import { ForbiddenCircleIcon } from "@solar-icons/react-native/bold/forbidden-circle";
import { PenIcon } from "@solar-icons/react-native/bold/pen";
import { TrashBinMinimalisticIcon } from "@solar-icons/react-native/bold/trash-bin-minimalistic";
import { UserIcon } from "@solar-icons/react-native/bold/user";
import { VinylRecordIcon } from "@solar-icons/react-native/bold/vinyl-record";
import { TurntableMinimalisticIcon } from "@solar-icons/react-native/bold/turntable-minimalistic";
import { ForwardRightIcon } from "@solar-icons/react-native/bold/forward-right";

import { MenuDotsVerticalIcon } from "@solar-icons/react-native/bold/menu-dots-vertical";

import api from "@/lib/api";
import { Album, Review, ReviewWithAlbum } from "@/lib/types";
import {
    BottomSheetBackdrop,
    BottomSheetModal,
    BottomSheetScrollView,
    BottomSheetView,
    useBottomSheetModal,
} from "@gorhom/bottom-sheet";
import { AltArrowLeftIcon } from "@solar-icons/react-native/linear/alt-arrow-left";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    ActivityIndicator,
    Platform,
    Pressable,
    RefreshControl,
    StyleSheet,
    View,
} from "react-native";
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CommentsSection from "./comments/comments-section";
import {
    selectBackgroundColor,
    selectBackgroundGradient,
} from "@/lib/util/selectRightColor";

import { authClient } from "@/lib/auth-client";
import usePalette from "@/lib/util/usePalette";
import { darkenColor } from "@/lib/util/workWithColors";
import { useReview } from "@/lib/queries/review";

import { useBottomTabBarHeight } from "expo-router/build/layouts/TabsClient.js";
import { TabOverlay } from "@/components/core/tab-overlay";

export default function ReviewAlbumScreen({
    reviewData,
}: {
    reviewData: ReviewWithAlbum;
}) {
    const { data, refetch, isError } = useReview(reviewData.id as string);
    const { data: session } = authClient.useSession();
    const { data: palette } = usePalette(reviewData?.album.images[0].url);

    const tabBarHeight = useBottomTabBarHeight();

    const mainColor = palette
        ? selectBackgroundColor(palette).background
        : "#8065ef";
    const accentColor = palette
        ? selectBackgroundGradient(palette).accent
        : "#8065ef";

    const insets = useSafeAreaInsets();
    const router = useRouter();

    const scrollY = useSharedValue(0);

    const HEADER_MAX_HEIGHT = 264;
    const HEADER_MIN_HEIGHT = insets.top + 50;
    const SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

    const onScroll = useAnimatedScrollHandler((event) => {
        scrollY.value = event.contentOffset.y;
    });

    const backgroundStyle = useAnimatedStyle(() => {
        // Se rolar pra baixo (scroll positivo), o fundo sobe na mesma velocidade (-scrollY)
        // Se puxar a tela pra cima (bounce negativo), ele trava no 0 para não desgrudar do topo.
        const translateY = scrollY.value > 0 ? -scrollY.value : 0;

        // Dá uma leve esticada no gradiente se o usuário puxar a tela (overscroll)
        const scale =
            scrollY.value < 0
                ? 1 + Math.abs(scrollY.value) / HEADER_MAX_HEIGHT
                : 1;

        return {
            transform: [{ translateY }, { scale }],
        };
    });

    const topBarStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [SCROLL_DISTANCE - 40, SCROLL_DISTANCE], // Começa a aparecer 40px antes de bater no topo
            [0, 1],
            Extrapolation.CLAMP,
        );
        return { opacity };
    });

    const headerContentStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            scrollY.value,
            [0, SCROLL_DISTANCE / 1.5], // Some um pouco antes da metade do caminho
            [1, 0],
            Extrapolation.CLAMP,
        );
        return { opacity };
    });

    const bottomSheetRef = useRef<BottomSheetModal>(null);
    const snapPoints = useMemo(() => ["45%", "85%", "100%"], []);

    const openSheet = useCallback(() => {
        bottomSheetRef.current?.present();
    }, []);

    const { dismiss } = useBottomSheetModal();

    const [itsMine, setItsMine] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [commentsRefreshKey, setCommentsRefreshKey] = useState(0);

    const refreshComments = useCallback(() => {
        setCommentsRefreshKey((currentKey) => currentKey + 1);
    }, []);

    useEffect(() => {
        const checkOwnership = async () => {
            try {
                setItsMine(reviewData.Profile.id === session?.user?.id);
            } catch (error) {
                console.error("Error checking review ownership:", error);
            }
        };
        checkOwnership();
        // setItsMine(reviewData.user.id === myProfile.id);
    }, [reviewData]);

    const handleDelete = async () => {
        try {
            setIsLoading(true);
            await api.delete(`/reviews/${reviewData.id}`, {
                method: "DELETE",
            });
            router.back();
            setIsLoading(false);
        } catch (error) {
            console.error("Error deleting review:", error);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.container}>
                <Animated.View
                    style={[
                        styles.gradientContainer,
                        { height: HEADER_MAX_HEIGHT },
                        backgroundStyle,
                    ]}
                >
                    <LinearGradient
                        colors={[mainColor, "#161718"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={StyleSheet.absoluteFill}
                    />
                    <LinearGradient
                        colors={[accentColor, "#161718"]}
                        start={{ x: 1, y: 0 }}
                        end={{ x: 0, y: 1 }}
                        style={[StyleSheet.absoluteFill, { opacity: 0.5 }]}
                    />
                    <LinearGradient
                        colors={["transparent", "rgba(22, 23, 24, 1)"]}
                        start={{ x: 0.5, y: 0.2 }}
                        end={{ x: 0.5, y: 1 }}
                        style={StyleSheet.absoluteFill}
                    />
                </Animated.View>

                <FixedHeader
                    data={reviewData.album!}
                    mainColor={mainColor}
                    scrollY={scrollY}
                    type={"review"}
                />

                <Pressable
                    style={[
                        styles.dotsBtn,
                        {
                            top: insets.top + 4,
                            backgroundColor: darkenColor(mainColor, 0.3),
                        },
                    ]}
                    onPress={openSheet}
                >
                    <MenuDotsVerticalIcon
                        size={26}
                        color="#eee"
                        style={{ transform: [{ rotate: "90deg" }] }}
                    />
                </Pressable>

                <Animated.ScrollView
                    onScroll={onScroll}
                    scrollEventThrottle={16}
                    showsVerticalScrollIndicator={false}
                    style={{ zIndex: 1, flex: 1, position: "relative" }}

                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={() => {
                                setRefreshing(true);
                                refetch();
                                setRefreshing(false);
                            }}
                            progressViewOffset={
                                Platform.OS === "android" ? 24 + insets.top : 0
                            }
                            progressBackgroundColor="#282828"
                            colors={["#8065ef", "#8065ef"]}
                            style={{
                                borderWidth: 0.5,
                                borderColor: "#56595D",
                            }}
                        />
                    }
                >
                    <View
                        style={{
                            backgroundColor: "transparent",
                            paddingBottom: 16,
                            paddingTop: 16,
                            flexDirection: "row",
                        }}
                    >
                        <AlbumHeader
                            maxHeight={HEADER_MAX_HEIGHT}
                            data={reviewData.album!}
                            headerContentStyle={headerContentStyle}
                        />
                        <AlbumData
                            data={reviewData.album!}
                            headerContentStyle={headerContentStyle}
                        />
                    </View>
                    <ReviewScore review={reviewData} />
                    {reviewData.review.length > 0 && (
                        <ReviewContent review={reviewData} />
                    )}
                    <LikeButton
                        ratingId={reviewData.id}
                        initialCount={reviewData.likesCount}
                        size="md"
                        style={{ marginLeft: 16 }}
                    />
                    <Tracklist
                        review={reviewData}
                        albumTracks={reviewData.album!.tracks.items}
                    />
                    <AlbumExtraData data={reviewData.album!} />
                    <CommentsSection
                        reviewData={reviewData}
                        refreshKey={commentsRefreshKey}
                        refreshComments={refreshComments}
                    />
                    <View style={{ height: 164 }} />
                </Animated.ScrollView>

                <TabOverlay>
                    {tabBarHeight && (
                        <CommentInput
                            reviewId={reviewData.id}
                            onCommentPosted={refreshComments}
                            tabBarHeight={tabBarHeight}
                        />
                    )}
                </TabOverlay>

                <BottomSheetModal
                    ref={bottomSheetRef}
                    index={1}
                    snapPoints={snapPoints}
                    enablePanDownToClose
                    topInset={insets.top}
                    backgroundStyle={{
                        backgroundColor: "#161718",
                        borderRadius: 32,
                    }}
                    handleIndicatorStyle={{ backgroundColor: "#555" }}
                    enableDynamicSizing={true}
                    maxDynamicContentSize={500}
                    backdropComponent={(props) => (
                        <BottomSheetBackdrop
                            {...props}
                            disappearsOnIndex={-1}
                            appearsOnIndex={0}
                        />
                    )}
                >
                    <BottomSheetView>
                        <BottomSheetScrollView
                            contentContainerStyle={[
                                styles.sheetView,
                                { paddingBottom: insets.bottom },
                            ]}
                        >
                            {itsMine && (
                                <>
                                    <Pressable
                                        style={({ pressed }) => [
                                            styles.optBtn,
                                            {
                                                backgroundColor: pressed
                                                    ? "rgba(255, 255, 255, 0.05)"
                                                    : "transparent",
                                            },
                                        ]}
                                        onPress={() => {
                                            dismiss();
                                            setShowDeleteModal(true);
                                        }}
                                    >
                                        <TrashBinMinimalisticIcon
                                            size={24}
                                            color="#eee"
                                        />
                                        <TextDefault style={styles.optText}>
                                            Excluir
                                        </TextDefault>
                                    </Pressable>
                                    <Pressable
                                        style={({ pressed }) => [
                                            styles.optBtn,
                                            {
                                                backgroundColor: pressed
                                                    ? "rgba(255, 255, 255, 0.05)"
                                                    : "transparent",
                                            },
                                        ]}
                                        onPress={() => {
                                            router.push({
                                                pathname:
                                                    "/create/review/tracks/[id]",
                                                params: {
                                                    id: reviewData.album_id,
                                                },
                                            });
                                            dismiss();
                                        }}
                                    >
                                        <PenIcon size={24} color="#eee" />
                                        <TextDefault style={styles.optText}>
                                            Editar
                                        </TextDefault>
                                    </Pressable>
                                </>
                            )}
                            <ShareLargeBtn
                                type="review"
                                url={`https://whistle.kaizin.work/r/${reviewData.shorten}`}
                                dismiss={dismiss}
                            />
                            <Pressable
                                style={({ pressed }) => [
                                    styles.optBtn,
                                    {
                                        backgroundColor: pressed
                                            ? "rgba(255, 255, 255, 0.05)"
                                            : "transparent",
                                    },
                                ]}
                                onPress={() => {
                                    router.navigate(`/share/${reviewData.id}`);
                                    dismiss();
                                }}
                            >
                                <ForwardRightIcon size={24} color="#eee" />
                                <TextDefault style={styles.optText}>
                                    Compartilhar para Stories
                                </TextDefault>
                            </Pressable>
                            <Pressable
                                style={({ pressed }) => [
                                    styles.optBtn,
                                    {
                                        backgroundColor: pressed
                                            ? "rgba(255, 255, 255, 0.05)"
                                            : "transparent",
                                    },
                                ]}
                                onPress={() => {}}
                            >
                                <FlagIcon size={24} color="#eee" />
                                <TextDefault style={styles.optText}>
                                    Denunciar
                                </TextDefault>
                            </Pressable>
                            <Pressable
                                style={({ pressed }) => [
                                    styles.optBtn,
                                    {
                                        backgroundColor: pressed
                                            ? "rgba(255, 255, 255, 0.05)"
                                            : "transparent",
                                    },
                                ]}
                                onPress={() => {
                                    router.push({
                                        pathname: "/album/[id]",
                                        params: { id: reviewData.album_id },
                                    });
                                    dismiss();
                                }}
                            >
                                <VinylRecordIcon size={24} color="#eee" />
                                <TextDefault style={styles.optText}>
                                    Ver álbum
                                </TextDefault>
                            </Pressable>

                            <Pressable
                                style={({ pressed }) => [
                                    styles.optBtn,
                                    {
                                        backgroundColor: pressed
                                            ? "rgba(255, 255, 255, 0.05)"
                                            : "transparent",
                                    },
                                ]}
                                onPress={() => {
                                    router.push({
                                        pathname: `/artist/[id]`,
                                        params: {
                                            id: reviewData.album.artists[0].id,
                                        },
                                    });
                                    dismiss();
                                }}
                            >
                                <TurntableMinimalisticIcon
                                    size={24}
                                    color="#eee"
                                />
                                <TextDefault style={styles.optText}>
                                    Ver artista
                                </TextDefault>
                            </Pressable>
                            <Pressable
                                style={({ pressed }) => [
                                    styles.optBtn,
                                    {
                                        backgroundColor: pressed
                                            ? "rgba(255, 255, 255, 0.05)"
                                            : "transparent",
                                    },
                                ]}
                                onPress={() => {
                                    router.push({
                                        pathname: "/user/[id]",
                                        params: {
                                            id: reviewData.Profile.id,
                                        },
                                    });
                                    dismiss();
                                }}
                            >
                                <UserIcon size={24} color="#eee" />
                                <TextDefault style={styles.optText}>
                                    Ver usuário
                                </TextDefault>
                            </Pressable>
                            <Pressable
                                style={({ pressed }) => [
                                    styles.optBtn,
                                    {
                                        backgroundColor: pressed
                                            ? "rgba(255, 255, 255, 0.05)"
                                            : "transparent",
                                    },
                                ]}
                                onPress={() => {}}
                            >
                                <ForbiddenCircleIcon size={24} color="#eee" />
                                <TextDefault style={styles.optText}>
                                    Bloquear usuário
                                </TextDefault>
                            </Pressable>
                        </BottomSheetScrollView>
                    </BottomSheetView>
                </BottomSheetModal>

                <ConfirmModal
                    visible={showDeleteModal}
                    title="Apagar avaliação"
                    message="Essa ação não pode ser desfeita."
                    confirmLabel="Apagar"
                    cancelLabel="Cancelar"
                    confirmDestructive
                    onConfirm={() => {
                        handleDelete();
                        setShowDeleteModal(false);
                    }}
                    onCancel={() => setShowDeleteModal(false)}
                />

                {isLoading && (
                    <View
                        style={[
                            StyleSheet.absoluteFill,
                            {
                                justifyContent: "center",
                                alignItems: "center",
                                backgroundColor: "rgba(0,0,0,0.5)",
                                zIndex: 999,
                            },
                        ]}
                    >
                        <ActivityIndicator size="large" color="#8065ef" />
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#161718",
        // paddingBottom: 100,
    },
    gradientContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 0, // Fica atrás do ScrollView
    },
    fixedTopBar: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "#1c494f", // Cor final da barrinha
        zIndex: 10,
        alignItems: "center",
        justifyContent: "center",
        borderBottomWidth: 1,
        borderBottomColor: "rgba(255,255,255,0.05)",
    },
    fixedTitle: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
        width: "65%",
        textAlign: "center",
    },
    backButton: {
        position: "absolute",
        left: 16,
        zIndex: 11,
        width: 40,
        height: 40,
        justifyContent: "center",
        // backgroundColor: "rgba(255,255,255,0.05)",
    },

    dotsBtn: {
        position: "absolute",
        right: 16,
        zIndex: 11,
        width: 40,
        height: 40,
        backgroundColor: "rgba(22,23,24,0.7)",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 999,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },

    // AQUI ESTÁ O SEGREDO DO ENCAIXE PERFEITO
    lowerContent: {
        backgroundColor: "#161718", // A mesma cor que o gradiente termina
        paddingHorizontal: 16,
    },
    fakeReviewCard: {
        height: 80,
        backgroundColor: "#1e1e1e",
        borderRadius: 8,
        marginTop: 12,
    },
    moreData: {
        marginTop: 24,
        padding: 16,
        backgroundColor: "#1e1e1e",
    },
    sheetView: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 4,
    },
    optBtn: {
        flexDirection: "row",
        alignItems: "center",
        // backgroundColor: "transparent",
        padding: 12,
        width: "100%",
        borderRadius: 8,
    },
    optText: {
        color: "#eee",
        fontSize: 14,
        marginLeft: 12,
    },
    extraInfo: {
        color: "#777",
        fontSize: 14,
    },
});
