import { DraftStorage, ReviewDraft } from "@/store/reviewSessionStore";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    RefreshControl,
    ScrollView,
    StyleSheet,
    View,
    FlatList,
    ActivityIndicator,
    Pressable,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import TextDefault from "@/components/core/text-core";
import { useRouter } from "expo-router";
import DraftCard from "@/components/drafts/draft-card";

import { TrashBinMinimalisticIcon } from "@solar-icons/react-native/bold/trash-bin-minimalistic";
import { MenuDotsVerticalIcon } from "@solar-icons/react-native/bold/menu-dots-vertical";

import {
    BottomSheetBackdrop,
    BottomSheetModal,
    BottomSheetView,
    useBottomSheetModal,
} from "@gorhom/bottom-sheet";
import ConfirmModal from "@/components/core/confirm-modal";
import { ShareLargeBtn } from "@/components/core/share-btn";
import { useBottomTabBarHeight } from "expo-router/build/layouts/TabsClient.js";

export default function Drafts() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const tabBarHeight = useBottomTabBarHeight();
    const [drafts, setDrafts] = useState<ReviewDraft[]>([]);

    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = () => {
        setRefreshing(true);
        const orderedDrafts = DraftStorage.listAll().sort(
            (a, b) => b.savedAt - a.savedAt,
        );
        setDrafts(orderedDrafts);
        setRefreshing(false);
    };

    useEffect(() => {
        const orderedDrafts = DraftStorage.listAll().sort(
            (a, b) => b.savedAt - a.savedAt,
        );
        setDrafts(orderedDrafts);
    }, []);

    const bottomSheetRef = useRef<BottomSheetModal>(null);
    const snapPoints = useMemo(() => ["50%", "85%", "100%"], []);

    const openSheet = useCallback(() => {
        bottomSheetRef.current?.present();
    }, []);

    const { dismiss } = useBottomSheetModal();

    const [isLoading, setIsLoading] = useState(false);

    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const handleDelete = async () => {
        try {
            setIsLoading(true);
            DraftStorage.listAll().forEach((draft) => {
                DraftStorage.remove(draft.albumId);
            });
            setIsLoading(false);
            onRefresh();
        } catch (error) {
            console.error("Error deleting review:", error);
        }
    };

    return (
        <View style={{ flex: 1 }}>
            <View
                style={[styles.statusBarBg, { height: insets.top + 24 }]}
                pointerEvents="none"
            >
                <LinearGradient
                    colors={["#161718", "transparent"]}
                    style={StyleSheet.absoluteFill}
                />
            </View>
            <View
                style={[
                    styles.floatingBtn,
                    { top: insets.top + 4, paddingHorizontal: 16, left: 16 },
                ]}
            >
                <TextDefault style={styles.title}>Rascunhos</TextDefault>
            </View>
            <View
                style={[
                    styles.floatingBtn,
                    { top: insets.top + 4, width: 40, right: 16 },
                ]}
            >
                <Pressable onPress={openSheet}>
                    <MenuDotsVerticalIcon color="#eee" />
                </Pressable>
            </View>
            {/* <View
                    style={{
                        width: "100%",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingHorizontal: 16,
                        marginBottom: 8,
                        position: "absolute",
                        top: insets.top + 4,
                    }}
                >
                    <TextDefault style={styles.title}>Rascunhos</TextDefault>
                    <Pressable onPress={openSheet}>
                        <MenuDotsVerticalIcon color="#eee" />
                    </Pressable>
                </View> */}
            <View style={[styles.main]}>
                <FlatList
                    style={{ width: "100%" }}
                    contentContainerStyle={{
                        padding: 16,
                        gap: 12,
                        paddingBottom: tabBarHeight + 16,
                        paddingTop: insets.top + 60,
                    }}
                    data={drafts}
                    keyExtractor={(item) => String(item.albumId)}
                    renderItem={({ item }) => (
                        <DraftCard draft={item} onRefresh={onRefresh} />
                    )}
                    ListEmptyComponent={
                        <TextDefault style={styles.empty}>
                            Nenhum rascunho salvo.
                        </TextDefault>
                    }
                    refreshing={refreshing}

                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={() => {
                                setRefreshing(true);
                                onRefresh();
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
                    onRefresh={onRefresh}
                    showsVerticalScrollIndicator={false}
                />
            </View>
            <BottomSheetModal
                ref={bottomSheetRef}
                index={1}
                snapPoints={snapPoints}
                enablePanDownToClose
                topInset={insets.top}
                // containerStyle={{ zIndex: 1000 }}
                backgroundStyle={{
                    backgroundColor: "#161718",
                    borderRadius: 32,
                }}
                handleIndicatorStyle={{ backgroundColor: "#555" }}
                backdropComponent={(props) => (
                    <BottomSheetBackdrop
                        {...props}
                        disappearsOnIndex={-1}
                        appearsOnIndex={0}
                    />
                )}
            >
                <BottomSheetView>
                    <View style={styles.sheetView}>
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
                            <TrashBinMinimalisticIcon size={24} color="#eee" />
                            <TextDefault style={styles.optText}>
                                Excluir todos
                            </TextDefault>
                        </Pressable>
                    </View>
                </BottomSheetView>
            </BottomSheetModal>
            <ConfirmModal
                visible={showDeleteModal}
                title="Apagar rascunhos"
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
    );
}

const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: "#161718",
        alignItems: "center",
        justifyContent: "flex-start",
        width: "100%",
    },
    title: {
        color: "#eee",
        fontSize: 18,
        fontWeight: "800",
        alignSelf: "flex-start",
    },
    empty: {
        color: "#555",
        fontSize: 15,
        marginTop: 40,
        height: 40,
        textAlign: "center",
        textAlignVertical: "center",
    },
    card: {
        backgroundColor: "#212223",
        borderRadius: 12,
        padding: 16,
        gap: 4,
    },
    cardId: {
        color: "#eee",
        fontSize: 14,
        fontWeight: "bold",
    },
    cardMeta: {
        color: "#777",
        fontSize: 13,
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
    statusBarBg: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "transparent",
        zIndex: 10,
    },

    floatingBtn: {
        position: "absolute",
        zIndex: 11,
        height: 40,
        justifyContent: "center",
        backgroundColor: "rgba(22,23,24,0.7)",
        alignItems: "center",
        borderRadius: 999,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
});
