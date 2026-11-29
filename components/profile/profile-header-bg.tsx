import { selectBackgroundColor } from "@/lib/util/selectRightColor";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";

import chroma from "chroma-js";
import type { ColorThiefColorData } from "expo-color-thief-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import usePalette from "@/lib/util/usePalette";

export default function ProfileHeaderBG({ avatar_url, palette }: { avatar_url: string; palette: ColorThiefColorData[] }) {
    
    const { data: paletteData, isLoading, isError } = usePalette(avatar_url, {
        quality: 10,
    });

    const [mainColor, setMainColor] = useState((selectBackgroundColor(palette).background) || "#8065ef");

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

    return (
        <>
            <LinearGradient
                colors={[mainColor, "#161718"]}
                style={[StyleSheet.absoluteFill, { height: 180 }]}
            />

            <View
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    alignItems: "center",
                }}
            >
                <View
                    style={[
                        styles.blob,
                        {
                            backgroundColor: mainColor,
                            width: 624,
                            height: 486,
                            top: -264,
                            borderRadius: 9999,
                            filter: [{ blur: 78 }],
                            opacity: 0.6,
                        },
                    ]}
                />
                {mainColor && (
                    <>

                        <View
                            style={[
                                styles.blob,
                                {
                                    position: "absolute",
                                    backgroundColor: chroma(mainColor)
                                        .saturate(1)
                                        .hex(),
                                    width: 66,
                                    height: 168,
                                    top: 144,
                                    right: "22%",
                                    filter: [{ blur: 56 }],
                                    opacity: 0.6,
                                    zIndex: 0,
                                    transform: [{ rotate: "40deg" }],
                                },
                            ]}
                        />

                        <View
                            style={[
                                styles.blob,
                                {
                                    position: "absolute",
                                    backgroundColor: chroma(mainColor)
                                        .saturate(1)
                                        .hex(),
                                    width: 66,
                                    height: 168,
                                    top: 144,
                                    left: "22%",
                                    filter: [{ blur: 56 }],
                                    opacity: 0.6,
                                    zIndex: 0,
                                    transform: [{ rotate: "-40deg" }],
                                },
                            ]}
                        />

                        {/* centro */}
                        <View
                            style={[
                                styles.blob,
                                {
                                    position: "absolute",
                                    backgroundColor: chroma(mainColor)
                                        .brighten(0.5)
                                        .saturate(1)
                                        .hex(),
                                    width: 144,
                                    aspectRatio: 1,
                                    top: 186,
                                    left: "50%",
                                    marginLeft: -72,
                                    filter: [{ blur: 44 }],
                                    opacity: 0.7,
                                    zIndex: 0,
                                },
                            ]}
                        />
                    </>
                )}
            </View>

            <LinearGradient
                colors={["rgba(0,0,0,0.6)", "transparent"]}
                style={[StyleSheet.absoluteFill, { height: 180 }]}
            />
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
});
