import TextDefault from "@/components/core/text-core";
import PostEditor from "@/components/reviews/create/rich-text";
import api from "@/lib/api";
import { Album, Palette } from "@/lib/types";
import { DraftStorage, useReviewSession } from "@/store/reviewSessionStore";
import { CheckCircleIcon as CheckCircle } from "@solar-icons/react-native/bold/check-circle";
import { AltArrowLeftIcon } from "@solar-icons/react-native/outline/alt-arrow-left";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Pressable,
    StyleSheet,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function WriteReviewPage({
    album,
    colors,
}: {
    album: Album;
    colors: Palette;
}) {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const reviewText = useReviewSession((s) => s.reviewText);
    const setReviewText = useReviewSession((s) => s.setReviewText);
    const overallRating = useReviewSession((s) => s.overallRating);
    const getRatingsArray = useReviewSession((s) => s.getRatingsArray);
    const clearSession = useReviewSession((s) => s.clearSession);
    const albumId = useReviewSession((s) => s.albumId);
    const useMedia = useReviewSession((s) => s.useMedia);

    const [ready, setReady] = useState(false);
    const [publishing, setPublishing] = useState(false);
    const [saveState, setSaveState] = useState<"saved" | "saving">("saved");
    const latestTextRef = useRef<string>("");

    useEffect(() => {
        const init = async () => {
            if (albumId === album.id) {
                latestTextRef.current = reviewText;
                setReady(true);
                return;
            }

            const draft = DraftStorage.load(album.id);
            if (draft) {
                latestTextRef.current = draft.reviewText;
                setReady(true);
                return;
            }

            try {
                const response = await api.get(`/me/reviewed/${album.id}`);
                if (response.data.reviewed && response.data.rating?.review) {
                    setReviewText(response.data.rating.review);
                    latestTextRef.current = response.data.rating.review;
                }
            } catch (e) {
                console.error("Erro ao buscar review existente:", e);
            } finally {
                setReady(true);
            }
        };

        init();
    }, [album.id]);

    const text =
        albumId === album.id
            ? reviewText
            : (DraftStorage.load(album.id)?.reviewText ?? reviewText);
    const total =
        albumId === album.id
            ? overallRating
            : (DraftStorage.load(album.id)?.overallRating ?? overallRating);
    const ratings =
        albumId === album.id
            ? getRatingsArray()
            : Object.values(DraftStorage.load(album.id)?.ratings ?? {});

    const handleDraftChange = useCallback((value: string) => {
        latestTextRef.current = value;
        setSaveState("saving");
    }, []);

    const handleAutoSave = useCallback(
        (value: string) => {
            if (value !== reviewText) {
                setReviewText(value);
            }
            setSaveState("saved");
        },
        [reviewText, setReviewText],
    );

    const handleSubmit = async () => {
        setPublishing(true);
        const currentText = latestTextRef.current;

        const response = await api.post(`/reviews/upsert`, {
            albumId: album.id,
            ratings,
            review: currentText,
            markdown: currentText,
            total,
            published: true,
            manual: !useMedia,
        });

        if (!response.data.saved) {
            Alert.alert(
                "Erro",
                "Não foi possível salvar sua avaliação. Tente novamente.",
            );
            setPublishing(false);
            return;
        }

        console.log("Review saved successfully:", response.data);

        clearSession(album.id);
        router.dismissAll();
        router.replace("/(app)/(tabs)/(ahome)");
        requestAnimationFrame(() => {
            router.push({
                pathname: `/(app)/(tabs)/(ahome)/review/[id]`,
                params: { id: response.data.data.id },
            });
        });
    };

    if (!ready) {
        return (
            <View style={styles.overlay}>
                <ActivityIndicator size="large" color="#8065ef" />
            </View>
        );
    }

    return (
        <>
            <View style={[styles.container, { paddingTop: insets.top }]}>
                <View style={styles.header}>
                    <Pressable onPress={() => router.back()}>
                        <AltArrowLeftIcon size={32} color="#eee" />
                    </Pressable>
                    <View style={styles.centeredStatusContainer}>
                        <View
                            style={[
                                styles.saveStatus,
                                {
                                    backgroundColor:
                                        saveState === "saving"
                                            ? "rgba(255,255,255,0.05)"
                                            : "rgba(28, 165, 23,0.1)",
                                },
                            ]}
                        >
                            {saveState === "saving" ? (
                                <ActivityIndicator size={14} color="#aaa" />
                            ) : (
                                <CheckCircle size={14} color="#4ade80" />
                            )}
                            <TextDefault style={styles.saveStatusText}>
                                {saveState === "saving" ? "Salvando" : "Salvo"}
                            </TextDefault>
                        </View>
                    </View>
                    <Pressable onPress={handleSubmit} style={styles.btn}>
                        <TextDefault style={styles.btnText}>
                            Publicar
                        </TextDefault>
                    </Pressable>
                </View>

                <PostEditor
                    onDraftChange={handleDraftChange}
                    onAutoSave={handleAutoSave}
                    initialValue={text}
                    total={total}
                    album={album}
                />
            </View>

            {publishing && (
                <View style={styles.overlay}>
                    <ActivityIndicator size="large" color="#8065ef" />
                </View>
            )}
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: "100%",
        backgroundColor: "transparent",
        flexDirection: "column",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingBottom: 8,
    },
    saveStatus: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
    },
    saveStatusText: {
        color: "#bbb",
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 0.2,
    },
    centeredStatusContainer: {
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        height: 38,
        zIndex: -1,
    },
    btn: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: "#8065ef",
        borderRadius: 999,
        marginTop: 2,
    },
    btnText: {
        color: "#eee",
        fontSize: 16,
        fontWeight: "700",
    },
    overlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#16171888",
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 10,
    },
});
