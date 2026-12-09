import TextDefault from "@/components/core/text-core";
import { useRouter } from "expo-router";
import {
    StyleSheet,
    View,
    RefreshControl,
    Platform,
    ActivityIndicator,
} from "react-native";
import { Pressable } from "react-native-gesture-handler";
import Animated, {
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";
import { Key, useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ColorThiefColorData } from "expo-color-thief-native";

import { selectAlbumColor } from "@/lib/util/selectRightColor";
import AlbumData, { AlbumExtraData } from "@/components/albuns/data";
import AlbumHeader from "@/components/albuns/header";
import Tracklist from "@/components/albuns/tracklist";
import WishlistAlbumBtn from "@/components/albuns/wishlist-album-btn";
import FixedHeader from "@/components/core/fixed-header";
import { AppleMusicTrack, Track, UserProfile } from "@/lib/types";
import MoreFromArtist from "@/components/albuns/aditionals/more-from-artist";
import { useAlbum } from "@/lib/queries/album";

import { TabOverlay } from "@/components/core/tab-overlay";

import { useBottomTabBarHeight } from "expo-router/build/layouts/TabsClient.js";
import TrackHeader from "@/components/tracks/track-header";
import { useTrack, useTrackLyrics } from "@/lib/queries/track";
import TrackLyrics from "@/components/tracks/track-lyrics";
import TrackComposers from "@/components/tracks/track-composers";
import TrackArtists from "@/components/tracks/track-artists";
import { LinearGradient } from "expo-linear-gradient";
import { darkenColor } from "@/lib/util/workWithColors";
import LyricsHeader from "@/components/tracks/lyrics/lyrics-header";

export default function LyricsScreen({
    trackData,
    palette,
}: {
    trackData: Track;
    palette: ColorThiefColorData[];
}) {
    const insets = useSafeAreaInsets();
    const router = useRouter();

    const { data: albumD, refetch } = useTrack(trackData.id);
    const {
        data: lyricsData,
        isPending,
        isError,
    } = useTrackLyrics(trackData.id);

    const scrollY = useSharedValue(0);

    const HEADER_MAX_HEIGHT = 324; // Tamanho total da área do gradiente
    const HEADER_MIN_HEIGHT = insets.top + 50; // Tamanho da barrinha que vai ficar fixa
    const SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

    const mainColor = selectAlbumColor(palette).hex;

    const onScroll = useAnimatedScrollHandler((event) => {
        scrollY.value = event.contentOffset.y;
    });

    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const [refreshing, setRefreshing] = useState(false);

    return (
        <View style={[styles.container, [{ backgroundColor: mainColor }]]}>
            <LinearGradient
                colors={[mainColor, mainColor, darkenColor(mainColor, 0.6, true)]}
                locations={[0, 0.3, 1]}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.gradient}
            />
            <LyricsHeader data={trackData} />
            <View
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: HEADER_MAX_HEIGHT,

                    zIndex: 10,
                }}
            >
                <View
                    style={{
                        backgroundColor: mainColor,
                        height: insets.top + 128,
                    }}
                />
                <LinearGradient
                    colors={[mainColor, "transparent"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={{
                        height: 84,
                        pointerEvents: "none",
                        top: -5,
                    }}
                    pointerEvents="none"
                />
            </View>
            <View
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,

                    zIndex: 10, 
                }}
            >
                <LinearGradient
                    colors={[darkenColor(mainColor, 0.6, true), "transparent"]}
                    start={{ x: 0, y: 1 }}
                    end={{ x: 0, y: 0 }}
                    style={{
                        height: 124,
                        pointerEvents: "none",
                        bottom: -5,
                    }}
                    pointerEvents="none"
                />
                <View
                    style={{
                        backgroundColor: darkenColor(mainColor, 0.6, true),
                        height: insets.bottom,
                    }}
                />
            </View>

            <Animated.ScrollView
                onScroll={onScroll}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                            setRefreshing(true);
                            refetch();
                            setRefreshing(false);
                        }}
                        progressViewOffset={
                            Platform.OS === "android" ? 144 + 64 + insets.top : 0
                        }
                        progressBackgroundColor="#282828"
                        colors={["#8065ef", "#8065ef"]}
                        style={{
                            borderWidth: 0.5,
                            borderColor: "#56595D",
                            zIndex: 15,
                        }}
                    />
                }
                contentContainerStyle={{
                    paddingBottom: insets.bottom + 80,
                    paddingTop: insets.top + 144 + 64,
                    paddingHorizontal: 24,
                    gap: 16,
                    // backgroundColor: "#161718",
                    zIndex: 5,
                }}
            >
                {isPending ? (
                    <View style={styles.card}>
                        <ActivityIndicator size="large" color="#eee" />
                    </View>
                ) : isError ? null : lyricsData ? (
                    <View style={styles.linesWrapper}>
                        {lyricsData.lines.map(
                            (
                                line: {
                                    words: string;
                                    startTime: number;
                                    endTime: number;
                                },
                                index: Key | null | undefined,
                            ) => (
                                <View key={index}>
                                    <TextDefault style={styles.pillText}>
                                        {line.words}
                                    </TextDefault>
                                </View>
                            ),
                        )}
                    </View>
                ) : (
                    <View
                        style={[
                            styles.card,
                            { padding: 16, backgroundColor: "#1e1e1e" },
                        ]}
                    >
                        <TextDefault style={{ color: "#eee" }}>
                            Nenhuma letra disponível
                        </TextDefault>
                    </View>
                )}
            </Animated.ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: "#161718", 
        height: "100%",
    },
    gradient: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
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
    },
    backButton: {
        position: "absolute",
        left: 16,
        zIndex: 11,
        width: 40,
        height: 40,
        borderRadius: 999,

        backgroundColor: "rgba(22,23,24,0.7)",
        alignItems: "center",
        justifyContent: "center",
    },
    favoriteBtn: {
        position: "absolute",
        right: 16,
        zIndex: 11,
        width: 40,
        height: 40,
        backgroundColor: "rgba(22,23,24,0.7)",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 999,
    },
    reviewButton: {
        height: 46,
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#8065ef",
        borderRadius: 12,
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    fav: {
        position: "absolute",
        // left: 16,
        right: 16,
        bottom: 64,
        zIndex: 11,
        height: 46,
        width: 46,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#1c494f",
        borderRadius: 12,
        paddingHorizontal: 20,
        paddingVertical: 12,
    },

    lowerContent: {
        backgroundColor: "#161718", // A mesma cor que o gradiente termina
        paddingHorizontal: 20,
        paddingTop: 24,
        minHeight: 1000,
    },
    sectionTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
    score: { color: "#fff", fontSize: 36, fontWeight: "900", marginTop: 8 },
    date: { color: "#777", fontSize: 14, marginTop: 4 },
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
    extraInfo: {
        color: "#777",
        fontSize: 14,
    },
    blob: {
        position: "absolute",
        borderRadius: 999,
        opacity: 0.6,
    },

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
        gap: 16,
    },
    pillText: {
        color: "#fff",
        opacity: 0.8,
        fontSize: 20,
        fontFamily: "Walsheim",
        fontWeight: "700",
        lineHeight: 28,
    },
});
