import { LinearGradient } from "expo-linear-gradient";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pressable, StyleSheet, Modal, View } from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { ColorThiefColorData } from "expo-color-thief-native";
import usePalette from "@/lib/util/usePalette";
import { selectBackgroundColor } from "@/lib/util/selectRightColor";
import { TrashBinMinimalisticIcon } from "@solar-icons/react-native/linear/trash-bin-minimalistic";
import { GalleryWideIcon } from "@solar-icons/react-native/linear/gallery-wide";

import {
    BottomSheetBackdrop,
    BottomSheetModal,
    BottomSheetView,
} from "@gorhom/bottom-sheet";
import TextDefault from "@/components/core/text-core";

export default function EditBannerBg({
    avatar_url,
    banner_url,
    palette,
    onPickBanner,
    setBannerNull,
}: {
    avatar_url: string;
    banner_url: string | null;
    palette: ColorThiefColorData[];
    onPickBanner: (type: "pic" | "gif") => void;
    setBannerNull: () => void;
}) {
    const insets = useSafeAreaInsets();
    const url_test =
        "https://pbs.twimg.com/profile_banners/1467661268215549953/1777712206/1500x500";

    const {
        data: paletteData,
        isLoading,
        isError,
    } = usePalette(avatar_url, {
        quality: 10,
    });

    const [mainColor, setMainColor] = useState(
        selectBackgroundColor(palette).background || "#8065ef",
    );

    useEffect(() => {
        const fetchColors = async () => {
            try {
                if (paletteData) {
                    setMainColor(selectBackgroundColor(paletteData).background);
                }
            } catch (error) {
                console.error("Error fetching colors:", error);
            }
        };
        fetchColors();
    }, [avatar_url, palette, isLoading]);

    const sheetRef = useRef<BottomSheetModal>(null);
    const snapPoints = useMemo(() => ["45%", "100%"], []);

    const openSheet = useCallback(() => {
        sheetRef.current?.present();
    }, []);

    const closeSheet = useCallback(() => {
        sheetRef.current?.close();
    }, []);

    return (
        <>
            <LinearGradient
                colors={[mainColor, "#212223"]}
                style={[StyleSheet.absoluteFill, { height: 164 }]}
            />

            <LinearGradient
                colors={["rgba(0,0,0,0.6)", "transparent"]}
                style={[StyleSheet.absoluteFill, { height: 164 }]}
            />
            {banner_url && (
                <Pressable
                    style={{
                        position: "absolute",
                        top: 8,
                        left: 8,
                        zIndex: 10,
                        backgroundColor: "rgba(128, 101, 239, 0.8)",
                        padding: 8,
                        borderRadius: 999,
                    }}
                    onPress={setBannerNull}
                >
                    <TrashBinMinimalisticIcon size={18} color="#eee" />
                </Pressable>
            )}
            <Pressable
                style={{
                    width: "100%",
                    height: 164,
                    position: "absolute",
                    top: 0,
                    left: 0,
                }}
                onPress={() => {
                    // onPickBanner();
                    openSheet();
                }}
            >
                {banner_url && (
                    <Image
                        source={{ uri: banner_url }}
                        contentFit="cover"
                        transition={200}
                        style={{
                            width: "100%",
                            height: "100%",
                            position: "absolute",
                            top: 0,
                            left: 0,
                            zIndex: 1,
                        }}
                    />
                )}
                <View style={styles.bannerOverlay}>
                    <GalleryWideIcon size={32} color="#eee" />
                </View>
                <LinearGradient
                    colors={["transparent", "#212223"]}
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 120,
                        zIndex: 2,
                        pointerEvents: "none",
                    }}
                />
            </Pressable>

            <BottomSheetModal
                ref={sheetRef}
                snapPoints={snapPoints}
                enablePanDownToClose
                topInset={insets.top}
                enableDynamicSizing={false}
                enableOverDrag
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
                <BottomSheetView
                    style={{
                        flex: 1,
                        backgroundColor: "#161718",
                        borderRadius: 32,
                    }}
                >
                    <Pressable
                        onPress={() => {
                            onPickBanner("pic");
                            closeSheet();
                        }}
                        style={{
                            padding: 16,
                            borderBottomWidth: 1,
                            borderBottomColor: "#222",
                        }}
                    >
                        <TextDefault>Importar imagem</TextDefault>
                        <TextDefault style={{ marginTop: 4, color: "#777", fontSize: 12 }}>
                            Você poderá cortar a imagem no formato de banner. Recomendamos imagens com proporção 2.5:1, como 1250x500px.
                        </TextDefault>
                    </Pressable>
                    <Pressable
                        onPress={() => {
                            onPickBanner("gif");
                            closeSheet();
                        }}
                        style={{
                            padding: 16,
                        }}
                    >
                        <TextDefault>Importar GIF animado</TextDefault>
                        <TextDefault style={{ marginTop: 4, color: "#777", fontSize: 12 }}>
                            Você não poderá cortar o gif, ele precisa ter as
                            dimensões de banner.
                        </TextDefault>
                    </Pressable>
                </BottomSheetView>
            </BottomSheetModal>
        </>
    );
}

const styles = StyleSheet.create({
    scene: {
        overflow: "hidden",
        position: "relative",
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
    modalBackground: {
        flex: 1,
        backgroundColor: "rgba(22,23,24,0.7)",
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
    },
    modalImage: {
        width: "100%",
        height: "auto",
        aspectRatio: 3 / 1,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
    bannerOverlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
        backgroundColor: "gray",
        alignItems: "center",
        justifyContent: "center",
    },
});
