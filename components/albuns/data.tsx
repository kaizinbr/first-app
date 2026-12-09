import {
    Text,
    Image,
    View,
    StyleSheet,
    ScrollView,
    Platform,
    Pressable,
    StatusBar as RNStatusBar,
    Dimensions,
} from "react-native";
import TextDefault from "@/components/core/text-core";
import { Album, AppleMusicAlbum } from "@/lib/types";
import { useRouter } from "expo-router";
import * as Linking from "expo-linking";

import { useCallback, useEffect, useState } from "react";
import Animated, {
    useAnimatedStyle,
    useAnimatedScrollHandler,
    useSharedValue,
    interpolate,
    Extrapolation,
    withTiming,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

export default function AlbumData({
    data,
    am,
}: {
    data: Album;
    am: AppleMusicAlbum | null;
}) {
    const router = useRouter();

    const [expanded, setExpanded] = useState(false);
    const [fullHeight, setFullHeight] = useState(0);
    const wikiHeight = useSharedValue(80);

    const wikiStyle = useAnimatedStyle(() => ({
        height: wikiHeight.value,
    }));

    const toggleWiki = () => {
        if (fullHeight <= 80) return;

        const next = !expanded;
        setExpanded(next);
        wikiHeight.value = withTiming(next ? fullHeight : 80, {
            duration: 300,
        });
    };

    return (
        <View style={[styles.container, { marginTop: -24 }]}>
            <TextDefault style={styles.albumType}>
                {data.total_tracks < 4
                    ? "Single"
                    : data.total_tracks < 8
                      ? "EP"
                      : "Álbum"}{" "}
                • {new Date(data.release_date).getFullYear()} •{" "}
                {data.total_tracks} faixa{data.total_tracks > 1 ? "s" : ""}
            </TextDefault>
            <TextDefault style={styles.albumTitle}>{data.name}</TextDefault>
            <Pressable
                onPress={() => router.push(`/artist/${data.artists[0].id}`)}
            >
                <TextDefault style={styles.albumArtist}>
                    {data.artists.map((artist: any) => artist.name).join(", ")}
                </TextDefault>
            </Pressable>
            <Pressable
                onPress={() => Linking.openURL(data.external_urls.spotify)}
                style={styles.spotifyButton}
            >
                <TextDefault style={styles.spotifyText}>
                    Ouça no Spotify
                </TextDefault>
            </Pressable>
            {am! && am.description?.full ? (
                <View style={{ zIndex: 10 }}>
                    <Pressable style={styles.sec} onPress={toggleWiki}>
                        <Animated.View
                            style={[{ overflow: "hidden" }, wikiStyle]}
                        >
                            <View
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                }}
                                onLayout={(e) => {
                                    const h = e.nativeEvent.layout.height;
                                    setFullHeight(h);
                                    wikiHeight.value = expanded
                                        ? h
                                        : Math.min(h, 80);
                                }}
                            >
                                <TextDefault style={styles.descriptionText}>
                                    {am.description.full}
                                </TextDefault>
                            </View>

                            {fullHeight > 80 && !expanded && (
                                <LinearGradient
                                    colors={["transparent", "#212223"]}
                                    style={{
                                        position: "absolute",
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        height: 40,
                                    }}
                                />
                            )}
                        </Animated.View>
                    </Pressable>
                </View>
            ) : (
                data.lastfmData?.wiki && (
                    <View style={{ zIndex: 10 }}>
                        <Pressable style={styles.sec} onPress={toggleWiki}>
                            <Animated.View
                                style={[{ overflow: "hidden" }, wikiStyle]}
                            >
                                <View
                                    style={{
                                        position: "absolute",
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                    }}
                                    onLayout={(e) => {
                                        const h = e.nativeEvent.layout.height;
                                        setFullHeight(h);
                                        wikiHeight.value = expanded
                                            ? h
                                            : Math.min(h, 80);
                                    }}
                                >
                                    <TextDefault style={styles.descriptionText}>
                                        {data.lastfmData?.wiki?.content}
                                    </TextDefault>
                                </View>

                                {fullHeight > 80 && !expanded && (
                                    <LinearGradient
                                        colors={["transparent", "#212223"]}
                                        style={{
                                            position: "absolute",
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            height: 40,
                                        }}
                                    />
                                )}
                            </Animated.View>
                        </Pressable>
                    </View>
                )
            )}
        </View>
    );
}

export function AlbumExtraData({ data }: { data: Album }) {
    const releaseDate = new Date(data.release_date + "T00:00:00");
    const totalTracks = data.tracks.items.length;
    const totalDurationMs = data.tracks.items.reduce(
        (sum, track) => sum + track.duration_ms,
        0,
    );
    const totalDurationHours = Math.floor(totalDurationMs / 3600000);
    const totalDurationMin = Math.floor((totalDurationMs % 3600000) / 60000)
        .toString()
        .padStart(2, "0");

    return (
        <View style={[styles.container]}>
            <TextDefault style={styles.extraInfo}>
                Lançado em{" "}
                {new Date(data.release_date + "T00:00:00").toLocaleDateString(
                    "pt-BR",
                )}
            </TextDefault>
            <TextDefault style={styles.extraInfo}>
                {totalTracks} faixa{totalTracks > 1 ? "s" : ""} • Duração total:{" "}
                {totalDurationHours > 0 ? `${totalDurationHours}h` : ""}
                {totalDurationMin}m
            </TextDefault>
            <TextDefault style={styles.extraInfo}>
                {data.label ? `Gravadora: ${data.label}` : "Gravadora: N/A"}
            </TextDefault>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 16,
        backgroundColor: "transparent",
        zIndex: 10,
    },
    albumArt: {
        width: 200,
        height: 200,
        borderRadius: 12,
        marginTop: 100,
        marginBottom: 32,
        alignSelf: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
    albumType: {
        color: "#dbdbdb",
        fontSize: 12,
        fontWeight: "500",
    },
    albumTitle: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "800",
        marginTop: 4,
    },
    albumArtist: {
        color: "#dbdbdb",
        fontSize: 16,
        fontWeight: "500",
        marginTop: 4,
    },
    spotifyButton: {
        backgroundColor: "#8065ef",
        borderWidth: 1,
        borderColor: "#8065ef",
        padding: 8,
        borderRadius: 999,
        marginTop: 16,
        width: 164,
        alignItems: "center",
        marginBottom: 16,
    },
    spotifyText: {
        color: "#eee",
        fontSize: 14,
        fontWeight: "500",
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
    descriptionTitle: {
        color: "#989898",
        fontSize: 12,
        fontWeight: "bold",
    },
    descriptionText: {
        color: "#eee",
        fontSize: 14,
        lineHeight: 20,
    },
    sec: {
        backgroundColor: "#212223",
        padding: 16,
        borderRadius: 12,
        gap: 4,
    },
});
