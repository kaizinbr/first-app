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

export default function LyricsHeader({ data }: { data: Track }) {
    const insets = useSafeAreaInsets();

    return (
            <Animated.View
                style={[
                    styles.container,
                    {
                        top: insets.top,
                    },
                ]}
            >
                <Animated.View style={{}}>
                    <Image
                        source={{ uri: data.album.images[0].url }}
                        style={styles.albumArt}
                    />
                </Animated.View>
                <Animated.View
                    style={{
                        flex: 1,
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
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: "red",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 16,
        paddingTop: 16,
        gap: 16,
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 15,
    },
    gradientContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 0, // Fica atrás do ScrollView
    },
    albumArt: {
        width: "15%",
        height: "auto",
        aspectRatio: 1,
        minHeight: 74,
        minWidth: 74,
        borderRadius: 12,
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
    },
    albumArtist: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "bold",
        marginTop: 4,
        opacity: 0.8,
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
