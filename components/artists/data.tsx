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
import Animated, {
    useAnimatedStyle,
    useAnimatedScrollHandler,
    useSharedValue,
    interpolate,
    Extrapolation,
    withTiming,
} from "react-native-reanimated";
import TextDefault from "@/components/core/text-core";
import { useCallback, useEffect, useState } from "react";
import { ArtistResponse } from "@/lib/types";
import { LinearGradient } from "expo-linear-gradient";

export default function ArtistData({ data }: { data: ArtistResponse }) {
    // console.log("data in ArtistData:", data);

    const [expanded, setExpanded] = useState(false);
    const [fullHeight, setFullHeight] = useState(0);
    const bioHeight = useSharedValue(80);

    const bioStyle = useAnimatedStyle(() => ({
        height: bioHeight.value,
    }));

    const toggleBio = () => {
        if (fullHeight <= 80) return;

        const next = !expanded;
        setExpanded(next);
        bioHeight.value = withTiming(next ? fullHeight : 80, {
            duration: 300,
        });
    };

    return (
        <>
            <Animated.View style={[styles.container]}>
                <TextDefault style={styles.artistsTag}>Artista</TextDefault>
                <TextDefault style={styles.artistTitle}>
                    {data.name}
                </TextDefault>
                <TextDefault style={styles.artistsSubtitle}>
                    {data.followers?.total.toLocaleString("pt-br")} seguidores
                </TextDefault>
            </Animated.View>

            {data.lastfmData?.bio?.content && (
                <View style={{ padding: 16, gap: 16, zIndex: 10 }}>
                    <Pressable style={styles.sec} onPress={toggleBio}>
                        <TextDefault style={styles.descriptionTitle}>
                            Biografia
                        </TextDefault>
                        <Animated.View
                            style={[{ overflow: "hidden" }, bioStyle]}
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
                                    bioHeight.value = expanded
                                        ? h
                                        : Math.min(h, 80);
                                }}
                            >
                                <TextDefault style={styles.descriptionText}>
                                    {data.lastfmData?.bio?.content}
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
                            />)}
                        </Animated.View>
                    </Pressable>
                </View>
            )}
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 16,
        backgroundColor: "transparent",
        zIndex: 10,
        marginTop: -16,
    },
    artist: {
        width: "100%",
        height: "auto",
        aspectRatio: 1,
        minHeight: 200,
        minWidth: 200,
        marginBottom: 32,
        alignSelf: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
    artistsTag: {
        color: "#dbdbdb",
        fontSize: 12,
        fontWeight: "500",
    },
    artistTitle: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "800",
        marginTop: 4,
    },
    artistsSubtitle: {
        color: "#dbdbdb",
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 4,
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