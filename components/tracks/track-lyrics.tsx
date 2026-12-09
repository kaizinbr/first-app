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
    ActivityIndicator,
} from "react-native";

import {
    JSXElementConstructor,
    Key,
    ReactElement,
    ReactNode,
    ReactPortal,
    useCallback,
    useEffect,
    useState,
} from "react";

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
import { darkenColor } from "@/lib/util/workWithColors";
import { useTrackLyrics } from "@/lib/queries/track";
import { SquircleView } from "expo-squircle-view";

export default function TrackLyrics({
    data,
    palette,
}: {
    data: Track;
    palette: ColorThiefColorData[];
}) {
    const [showModal, setShowModal] = useState(false);

    const { data: lyricsData, isPending, isError } = useTrackLyrics(data.id);
    // console.log("lyricsData:", lyricsData.lines);

    const mainColor = palette
        ? selectBackgroundColor(palette).background
        : "#8065ef";
    const accentColor = palette
        ? selectBackgroundGradient(palette).accent
        : "#8065ef";

    const insets = useSafeAreaInsets();
    const router = useRouter();

    return (
        <>
            {isPending ? (
                <View style={styles.card}>
                    <ActivityIndicator size="large" color="#8065ef" />
                </View>
            ) : isError ? (
                null
            ) : lyricsData ? (
                <Pressable
                    onPress={() => {
                        router.push({
                            pathname: '/lyrics/[id]',
                            params: { id: data.id },
                        });
                    }}
                    style={{ width: "100%", paddingHorizontal: 16 }}
                >
                    <SquircleView
                        cornerSmoothing={100}
                        preserveSmoothing={true}
                        style={[styles.card]}
                    >
                            <LinearGradient
                                colors={[
                                    darkenColor(mainColor, 0.6, true),
                                    mainColor,
                                ]}
                                start={{ x: 1, y: 0 }}
                                end={{ x: 0, y: 1 }}
                                style={styles.gradient}
                            >
                                <View style={styles.header}>
                                    <View style={{ flex: 1 }}>
                                        <TextDefault
                                            style={styles.artistName}
                                            numberOfLines={1}
                                        >
                                            Letras de {data.name}
                                        </TextDefault>
                                    </View>
                                </View>
                                <View style={styles.linesWrapper}>
                                    {lyricsData.lines
                                        .slice(0, 5)
                                        .map(
                                            (
                                                line: {
                                                    words: string;
                                                    startTime: number;
                                                    endTime: number;
                                                },
                                                index: Key | null | undefined,
                                            ) => (
                                                <View key={index}>
                                                    <TextDefault
                                                        style={styles.pillText}
                                                    >
                                                        {line.words}
                                                    </TextDefault>
                                                </View>
                                            ),
                                        )}
                                </View>
                            </LinearGradient>
                    </SquircleView>
                </Pressable>
            ) : (
                <View style={[styles.card, { padding: 16, backgroundColor: "#1e1e1e" }]}>
                    <TextDefault style={{ color: "#eee" }}>
                        Nenhuma letra disponível
                    </TextDefault>
                </View>
            )}
        </>
    );
}

const styles = StyleSheet.create({
    card: {
        // backgroundColor: "#1e1e1e",
        borderRadius: 18,
        overflow: "hidden",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    albumArt: {
        width: 36,
        height: 36,
        borderRadius: 6,
    },
    trackName: {
        color: "#eee",
        fontSize: 13,
        fontFamily: "Walsheim",
        fontWeight: "700",
    },
    artistName: {
        color: "#d5d6d7",
        fontSize: 12,
        fontFamily: "Walsheim",
    },
    linesWrapper: {
        gap: 6,
    },
    pillText: {
        color: "#eee",
        fontSize: 16,
        fontFamily: "Walsheim",
        fontWeight: "700",
        lineHeight: 20,
    },
    closeBtn: {
        position: "absolute",
        top: 8,
        right: 8,
        zIndex: 10,
        padding: 4,
    },
    gradient: {
        padding: 16,
        gap: 12,
    },
});
