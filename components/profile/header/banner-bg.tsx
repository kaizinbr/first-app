import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Modal, View } from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { ColorThiefColorData } from "expo-color-thief-native";
import usePalette from "@/lib/util/usePalette";
import { selectBackgroundColor } from "@/lib/util/selectRightColor";

export default function BannerBg({
    avatar_url,
    banner_url,
    palette,
}: {
    avatar_url: string;
    banner_url: string | null;
    palette: ColorThiefColorData[];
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

    const [showModal, setShowModal] = useState(false);

    return (
        <View style={[styles.gradientContainer]}>
            <LinearGradient
                colors={[mainColor, "#161718"]}
                style={[
                    StyleSheet.absoluteFill,
                    {
                        width: "100%",
                        height: "100%",
                    },
                ]}
            />
            <View
                style={{
                    width: "100%",
                    aspectRatio: 2.5 / 1,
                    position: "absolute",
                    top: 0,
                    left: 0,
                }}
            >
                {banner_url && (
                    <>
                        <Pressable
                            onPress={() => {
                                setShowModal(true);
                            }}
                        >
                            <Image
                                source={{ uri: banner_url }}
                                contentFit="cover"
                                transition={200}
                                style={{ width: "100%", height: "100%" }}
                            />
                        </Pressable>
                        <LinearGradient
                            colors={["transparent", "#161718"]}
                            style={{
                                position: "absolute",
                                bottom: 0,
                                left: 0,
                                right: 0,
                                height: 120,
                                pointerEvents: "none",
                            }}
                        />
                    </>
                )}
                {/* <LinearGradient
                    colors={["rgba(0,0,0,0.45)", "rgba(0,0,0,0)"]}
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: insets.top + 60,
                        pointerEvents: "none",
                    }}
                /> */}
            </View>

            <Modal
                visible={showModal}
                animationType="fade"
                transparent={true}
                onRequestClose={() => setShowModal(false)}
            >
                {banner_url && (
                    <Pressable
                        style={styles.modalBackground}
                        onPress={() => setShowModal(false)}
                    >
                        <Image
                            source={{ uri: banner_url }}
                            style={styles.modalImage}
                        />
                    </Pressable>
                )}
            </Modal>
        </View>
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
        zIndex: 0,
        width: "100%",
        aspectRatio: 2.5 / 1,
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
        // minHeight: 200,
        aspectRatio: 2.5 / 1,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
});
