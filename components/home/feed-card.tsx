import { truncateMarkdown } from "@/lib/util/truncate";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    View,
    Dimensions,
} from "react-native";
import { EnrichedMarkdownText } from "react-native-enriched-markdown";
import { Image } from "expo-image";
import Avatar from "@/components/core/avatar";
import TextDefault from "@/components/core/text-core";
import { AlbumCard } from "@/components/home/album-section";
import api from "@/lib/api";
import { ReviewWithAlbum } from "@/lib/types";
import { getPastShortRelativeTime } from "@/lib/util/time";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";

import { FlagIcon } from "@solar-icons/react-native/bold/flag";
import { ForbiddenCircleIcon } from "@solar-icons/react-native/bold/forbidden-circle";
import { PenIcon } from "@solar-icons/react-native/bold/pen";
import { TrashBinMinimalisticIcon } from "@solar-icons/react-native/bold/trash-bin-minimalistic";
import { UserIcon } from "@solar-icons/react-native/bold/user";
import { VinylRecordIcon } from "@solar-icons/react-native/bold/vinyl-record";
import { MenuDotsVerticalIcon } from "@solar-icons/react-native/bold/menu-dots-vertical";
import { TurntableMinimalisticIcon } from "@solar-icons/react-native/bold/turntable-minimalistic";
import { ForwardRightIcon } from "@solar-icons/react-native/bold/forward-right";

import {
    BottomSheetBackdrop,
    BottomSheetModal,
    BottomSheetScrollView,
    BottomSheetView,
    useBottomSheetModal,
} from "@gorhom/bottom-sheet";

import ConfirmModal from "@/components/core/confirm-modal";
import { ShareLargeBtn, ShareSmBtn } from "@/components/core/share-btn";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CommentButton } from "@/components/core/comment-card-btn";
import { LikeButton } from "@/components/reviews/like-btn";
import { SkeletonFeedCard } from "@/components/core/skeletons";
import { authClient } from "@/lib/auth-client";

const MAX_PREVIEW_CHARS = 500;

function FeedCard({
    review,
    onRefresh,
    refreshing,
    type = "list",
    from = "feed",
}: {
    review: ReviewWithAlbum;
    onRefresh: () => void;
    refreshing: boolean;
    type?: "list" | "grid";
    from?: "feed" | "profile" | "album";
}) {
    const { data: session } = authClient.useSession();
    const router = useRouter();

    const insets = useSafeAreaInsets();

    const width = Dimensions.get("window").width - 32;
    const [cardWidth, setCardWidth] = useState(width / 3 - 6);
    const [content, setContent] = useState<{
        jsonContent: any;
        html: string;
    } | null>(null);

    const [itsMine, setItsMine] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [deleted, setDeleted] = useState(false);

    const previewContent = review.review
        ? truncateMarkdown(review.review, MAX_PREVIEW_CHARS)
        : null;

    const isTruncated = review.review
        ? review.review.length > MAX_PREVIEW_CHARS
        : false;

    useEffect(() => {
        const fetchContent = async () => {
            if (!review.shorten) {
                // console.error("Review shorten is undefined");
                return;
            }

            if (
                !Array.isArray(review.content.content) ||
                review.content.content.length === 0 ||
                !Array.isArray(review.content.content[0].content) ||
                review.content.content[0].content.length === 0 ||
                review.content.content[0].content[0].text === ""
            ) {
                setContent(null);
                return;
            }
        };
        const checkOwnership = async () => {
            try {
                setItsMine(review.Profile.id === session?.user?.id);
            } catch (error) {
                console.error("Error checking review ownership:", error);
            }
        };

        fetchContent();

        checkOwnership();
    }, []);

    const bottomSheetRef = useRef<BottomSheetModal>(null);
    const snapPoints = useMemo(() => ["10%", "85%", "100%"], []);

    const openSheet = useCallback(() => {
        bottomSheetRef.current?.present();
    }, []);

    const { dismiss } = useBottomSheetModal();

    const handleDelete = async () => {
        try {
            setIsLoading(true);
            await api.delete(`/reviews/${review.id}`);
            // onRefresh();
            setDeleted(true);
            setIsLoading(false);
        } catch (error) {
            console.error("Error deleting review:", error);
        }
    };

    return (
        <>
            {refreshing ? (
                <SkeletonFeedCard />
            ) : type === "list" ? (
                <Pressable
                    onPress={() => router.push(`/review/${review.id}`)}
                    style={({ pressed }) => [
                        styles.main,
                        pressed && styles.mainPressed,
                        {
                            display: deleted ? "none" : "flex",
                        },
                    ]}
                    onLongPress={openSheet}
                >
                    <View style={styles.card}>
                        <Avatar data={review.Profile} size={40} />
                        {review.album ? (
                            <View style={styles.cardContent}>
                                <View
                                    style={{
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        alignItems: "flex-end",
                                        // backgroundColor: "blue",
                                    }}
                                >
                                    <Pressable
                                        onPress={() =>
                                            router.push({
                                                pathname: "/user/[id]",
                                                params: {
                                                    id: review.Profile.id,
                                                },
                                            })
                                        }
                                        style={{
                                            flexDirection: "row",
                                            maxWidth: "90%",
                                            alignItems: "flex-end",
                                            gap: 6,
                                            // backgroundColor: "red",
                                            // maxHeight: 22,
                                        }}
                                    >
                                        <TextDefault
                                            numberOfLines={1}
                                            style={[
                                                styles.cardTitle,
                                                {
                                                    maxWidth: "80%",
                                                    flexShrink: 1,
                                                },
                                            ]}
                                        >
                                            {review.Profile.name}
                                        </TextDefault>
                                        <TextDefault
                                            style={{
                                                color: "#777",
                                                fontSize: 12,
                                                marginBottom: 1,
                                            }}
                                        >
                                            ·
                                        </TextDefault>
                                        <TextDefault
                                            style={{
                                                color: "#777",
                                                fontSize: 12,
                                                marginBottom: 1,
                                            }}
                                        >
                                            @{review.Profile.username}
                                        </TextDefault>
                                    </Pressable>
                                    <View
                                        style={{
                                            flexDirection: "row",
                                            alignItems: "flex-end",
                                            marginBottom: 1,
                                        }}
                                    >
                                        <TextDefault
                                            style={{
                                                color: "#777",
                                                fontSize: 12,
                                            }}
                                        >
                                            {getPastShortRelativeTime(
                                                new Date(review.created_at),
                                                new Date(),
                                            )}
                                        </TextDefault>
                                    </View>
                                </View>
                                {previewContent ? (
                                    <>
                                        <EnrichedMarkdownText
                                            markdown={
                                                previewContent
                                                    ? previewContent
                                                    : ""
                                            }
                                            selectable={false}
                                            onLinkPress={({ url }) => {
                                                if (url.startsWith("http")) {
                                                    Linking.openURL(url);
                                                } else {
                                                    router.push({
                                                        pathname:
                                                            "/(app)/(tabs)/(drafts)/user/[id]",
                                                        params: {
                                                            id:
                                                                url.replace(
                                                                    "@",
                                                                    "",
                                                                ),
                                                        },
                                                    });
                                                }
                                            }}
                                            markdownStyle={{
                                                paragraph: {
                                                    color: "#fff",
                                                    fontSize: 14,
                                                    marginTop: 4,
                                                    lineHeight: 20,
                                                    fontFamily: "Walsheim",
                                                    fontWeight: "400",
                                                },
                                                h1: {
                                                    color: "#fff",
                                                    fontSize: 18,
                                                    fontWeight: "bold",
                                                    lineHeight: 24,
                                                    marginTop: 8,
                                                },
                                                h2: {
                                                    color: "#fff",
                                                    fontSize: 16,
                                                    fontWeight: "bold",
                                                    marginTop: 4,
                                                    lineHeight: 20,
                                                },
                                            }}
                                        />
                                        {isTruncated && (
                                            <TextDefault
                                                style={styles.readMore}
                                            >
                                                ler mais
                                            </TextDefault>
                                        )}
                                    </>
                                ) : null}

                                <AlbumCard
                                    image={review.album.images[0].url}
                                    value={
                                        review.total
                                            ? `${Number(review.total).toFixed(1)}/100`
                                            : "0/100"
                                    }
                                    subtitle={review.ratings.length}
                                    review={review}
                                />
                                <View style={styles.buttonSection}>
                                    <LikeButton
                                        ratingId={review.id}
                                        initialCount={review.likesCount}
                                        data={review}
                                        size="md"
                                    />
                                    <CommentButton
                                        reviewId={review.id}
                                        initialCount={review.commentsCount} // vem da query pública
                                        size="md"
                                    />

                                    <ShareSmBtn
                                        url={`https://whistle.kaizin.work/r/${review.shorten}`}
                                    />
                                    <Pressable
                                        onPress={(e) => {
                                            e.stopPropagation();
                                            openSheet();
                                        }}
                                    >
                                        <MenuDotsVerticalIcon
                                            color="#aaa"
                                            size={20}
                                        />
                                    </Pressable>
                                </View>
                            </View>
                        ) : null}
                    </View>
                </Pressable>
            ) : type === "grid" ? (
                <Pressable
                    onPress={() => router.push(`/review/${review.id}`)}
                    style={({ pressed }) => [
                        styles.main,
                        pressed && styles.mainPressed,
                        {
                            width: cardWidth,
                            // backgroundColor: "green",
                        },
                    ]}
                    onLongPress={openSheet}
                >
                    {review.album ? (
                        <>
                            <Image
                                source={{ uri: review.album.images[0].url }}
                                style={{
                                    width: cardWidth,
                                    borderRadius: 8,
                                    aspectRatio: 1,
                                }}
                            />
                            <TextDefault
                                numberOfLines={1}
                                style={[
                                    styles.cardTitle,
                                    {
                                        maxWidth: "80%",
                                        flexShrink: 1,
                                        fontSize: 12,
                                        marginTop: 4,
                                    },
                                ]}
                            >
                                {review.total
                                    ? `${Number(review.total).toFixed(1)}/100`
                                    : "0/100"}
                            </TextDefault>
                        </>
                    ) : null}
                </Pressable>
            ) : null}

            <BottomSheetModal
                ref={bottomSheetRef}
                index={1}
                snapPoints={snapPoints}
                enablePanDownToClose
                topInset={insets.top}
                containerStyle={{ zIndex: 1000 }}
                backgroundStyle={{ backgroundColor: "#161718", borderRadius: 32 }}
                handleIndicatorStyle={{ backgroundColor: "#555" }}
                backdropComponent={(props) => (
                    <BottomSheetBackdrop
                        {...props}
                        disappearsOnIndex={-1}
                        appearsOnIndex={0}
                    />
                )}
            >
                <BottomSheetView style={{ flex: 1 }}>
                    <BottomSheetScrollView
                        contentContainerStyle={[
                            styles.sheetView,
                            { paddingBottom: insets.bottom + 16 },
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
                                                from === "profile"
                                                    ? "/(app)/(tabs)/(profile)/review/[id]"
                                                    : "/(app)/(tabs)/(ahome)/review/[id]",
                                            params: { id: review.album_id },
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
                                                            router.navigate(`/share/${review.id}`);
                                                            dismiss();
                                                        }}
                                                    >
                                                        <ForwardRightIcon size={24} color="#eee" />
                                                        <TextDefault style={styles.optText}>
                                                            Compartilhar para Stories
                                                        </TextDefault>
                                                    </Pressable>
                        <ShareLargeBtn
                            type="review"
                            url={`https://whistle.kaizin.work/r/${review.shorten}`}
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
                                    pathname:
                                        from === "profile"
                                            ? "/(app)/(tabs)/(profile)/album/[id]"
                                            : "/(app)/(tabs)/(ahome)/album/[id]",
                                    params: { id: review.album_id },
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
                                    pathname:
                                        from === "profile"
                                            ? "/(app)/(tabs)/(profile)/artist/[id]"
                                            : "/(app)/(tabs)/(ahome)/artist/[id]",
                                    params: { id: review.album.artists[0].id },
                                });
                                dismiss();
                            }}
                        >
                            <TurntableMinimalisticIcon size={24} color="#eee" />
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
                                    pathname:
                                        from === "profile"
                                            ? "/(app)/(tabs)/(profile)/user/[id]"
                                            : "/(app)/(tabs)/(ahome)/user/[id]",
                                    params: {
                                        id: review.Profile.id,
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
        </>
    );
}

export default memo(FeedCard);

const styles = StyleSheet.create({
    main: {
        width: "100%",
        backgroundColor: "transparent",
    },
    mainPressed: {
        backgroundColor: "#1e1e1e",
    },
    card: {
        width: "100%",
        backgroundColor: "transparent",
        color: "#eee",
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 12,
        borderRadius: 8,
        flexDirection: "row",
        gap: 8,
    },
    cardImage: {
        width: 40,
        height: 40,
        backgroundColor: "#bbb",
        borderRadius: 40 * 0.306,
        marginBottom: 8,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontWeight: 500,
        color: "#eee",
        marginTop: 4,
        fontSize: 14,
        // maxHeight: 22,
        overflow: "visible",
        // wordWrap: "break-word",
    },
    albumSection: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginTop: 12,
        color: "#eee",
        padding: 12,
        backgroundColor: "#1e1e1e",
        borderRadius: 8,
        borderColor: "#333",
        borderWidth: 0.5,
    },
    albumSectionValue: {
        fontWeight: 900,
        color: "#eee",
        fontSize: 20,
    },
    albumSectionText: {
        color: "#eee",
        fontSize: 12,
        marginTop: 6,
    },
    cardDate: {
        marginTop: 8,
        color: "#aaa",
        fontSize: 12,
    },
    readMore: {
        marginTop: 8,
        color: "#8065ef",
        fontSize: 14,
        fontWeight: "bold",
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
    buttonSection: {
        marginTop: 4,
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },
});
