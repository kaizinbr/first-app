import {
    Text,
    Image,
    View,
    StyleSheet,
    Modal,
    Platform,
    Pressable,
    StatusBar as RNStatusBar,
    Dimensions,
} from "react-native";

import { useCallback, useEffect, useState } from "react";

import Animated, {
    useAnimatedStyle,
    useAnimatedScrollHandler,
    useSharedValue,
    interpolate,
    Extrapolation,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import {
    selectAlbumColor,
    selectBackgroundColor,
    selectBackgroundGradient,
} from "@/lib/util/selectRightColor";
import { ColorThiefColorData } from "@/modules/expo-color-thief-native/src";
import { Track } from "@/lib/types";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import TextDefault from "@/components/core/text-core";

export default function TrackHeader({
    maxHeight,
    data,
    headerContentStyle,
    palette,
    scrollY,
}: {
    maxHeight: number;
    data: Track;
    headerContentStyle?: any;
    palette: ColorThiefColorData[];
    scrollY?: any;
}) {
    const [showModal, setShowModal] = useState(false);

    const mainColor = palette
        ? selectBackgroundColor(palette).background
        : "#8065ef";
    const accentColor = palette
        ? selectBackgroundGradient(palette).accent
        : "#8065ef";

    const insets = useSafeAreaInsets();
    const router = useRouter();

    const onScroll = useAnimatedScrollHandler((event) => {
        scrollY.value = event.contentOffset.y;
    });

    const backgroundStyle = useAnimatedStyle(() => {
        // Se rolar pra baixo (scroll positivo), o fundo sobe na mesma velocidade (-scrollY)
        // Se puxar a tela pra cima (bounce negativo), ele trava no 0 para não desgrudar do topo.
        const translateY = scrollY.value > 0 ? -scrollY.value : 0;

        // Dá uma leve esticada no gradiente se o usuário puxar a tela (overscroll)
        const scale =
            scrollY.value < 0 ? 1 + Math.abs(scrollY.value) / maxHeight : 1;

        return {
            transform: [{ translateY }, { scale }],
        };
    });

    return (
        <>
            <Animated.View
                style={[
                    styles.gradientContainer,
                    { height: maxHeight },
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
            <Animated.View
                style={[
                    styles.container,
                    {
                        justifyContent: "flex-end",
                    },
                ]}
            >
                <Animated.View style={{}}>
                    <Pressable onPress={() => setShowModal(true)}>
                        <Image
                            source={{ uri: data.album.images[0].url }}
                            style={styles.albumArt}
                        />
                    </Pressable>
                </Animated.View>
                <Animated.View
                    style={{
                        flex: 1,
                        marginTop: 32,
                    }}
                >
                    <TextDefault style={styles.albumTitle}>
                        {data.name}
                    </TextDefault>
                    <TextDefault style={styles.albumArtist}>
                        {data.artists
                            .map((artist: any) => artist.name)
                            .join(", ")}
                    </TextDefault>
                </Animated.View>
            </Animated.View>

            <Modal
                visible={showModal}
                animationType="fade"
                transparent={true}
                onRequestClose={() => setShowModal(false)}
            >
                <Pressable
                    style={styles.modalBackground}
                    onPress={() => setShowModal(false)}
                >
                    <Image
                        source={{ uri: data.album.images[0].url }}
                        style={styles.modalImage}
                    />
                </Pressable>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "transparent",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 16,
        gap: 16,
    },
    gradientContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 0, // Fica atrás do ScrollView
    },
    albumArt: {
        width: "20%",
        height: "auto",
        aspectRatio: 1,
        minHeight: 128,
        minWidth: 128,
        borderRadius: 10,
        marginTop: 112,
        marginBottom: 32,
        alignSelf: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
    albumType: {
        color: "#c4c4c4",
        fontSize: 12,
        fontWeight: "500",
    },
    albumTitle: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "900",
        marginTop: 4,
    },
    albumArtist: {
        color: "#ccc",
        fontSize: 14,
        fontWeight: "bold",
        marginTop: 4,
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
        aspectRatio: 1,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
});
