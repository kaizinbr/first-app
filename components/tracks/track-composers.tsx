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
    ScrollView,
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
import { MusicNoteIcon } from "@solar-icons/react-native/bold/music-note";

export default function TrackComposers({ data }: { data: Track }) {
    const insets = useSafeAreaInsets();
    const router = useRouter();

    if (!data.am || !data.am.composers || data.am.composers.length === 0) {
        return null;
    }

    return (
        <View style={[styles.container]}>
            <TextDefault style={styles.sectionTitle}>Compositores</TextDefault>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[
                    { paddingVertical: 8, gap: 8, paddingHorizontal: 16 },
                ]}
            >
                {data.am.composers.map((composer, index) => (
                    <View
                        key={index}
                        style={{
                            alignItems: "center",
                            justifyContent: "flex-start",
                            marginRight: 16,
                            maxWidth: 84,
                        }}
                    >
                        {composer.artwork ? (
                            <Image
                                source={{ uri: composer.artwork.link }}
                                style={{
                                    width: 84,
                                    height: 84,
                                    borderRadius: 999,
                                    marginBottom: 8,
                                }}
                            />
                        ) : (
                            <View
                                style={{
                                    width: 84,
                                    height: 84,
                                    borderRadius: 999,
                                    marginBottom: 8,
                                    backgroundColor: "#333",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <MusicNoteIcon size={32} color="#ccc" />
                            </View>
                        )}
                        <TextDefault
                            style={{
                                color: "#eee",
                                fontSize: 12,
                                fontWeight: "bold",
                                textAlign: "center",
                            }}
                        >
                            {composer.name}
                        </TextDefault>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "flex-start",
        justifyContent: "flex-start",
        // paddingHorizontal: 16,
        gap: 4,
    },
    sectionTitle: {
        // color: "#eee",
        // fontSize: 16,
        // fontWeight: "bold",
        // marginBottom: 8,
        paddingHorizontal: 16,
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
