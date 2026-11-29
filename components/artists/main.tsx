import TextDefault from "@/components/core/text-core";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
    Platform,
    Pressable,
    RefreshControl,
    StyleSheet,
    View,
} from "react-native";
import Animated, {
    Extrapolation,
    interpolate,
    runOnJS,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ColorThiefColorData } from "expo-color-thief-native";

import ArtistAlbuns from "@/components/artists/albuns";
import FavoriteArtistBtn from "@/components/artists/favorite-artist-btn";
import Header from "@/components/artists/header";
import FixedHeader from "@/components/core/fixed-header";
import { AltArrowLeftIcon } from "@solar-icons/react-native/linear/alt-arrow-left";
import { ArtistResponse } from "@/lib/types";
import ArtistData from "@/components/artists/data";
import { selectAlbumColor } from "@/lib/util/selectRightColor";
import { useArtist, useArtistAlbuns } from "@/lib/queries/artist";
import { useCallback, useState } from "react";

export default function ArtistScreen({
    data,
    palette,
}: {
    data: ArtistResponse;
    palette: ColorThiefColorData[];
}) {
    const insets = useSafeAreaInsets();
    const router = useRouter();

    const { data: artistData, refetch } = useArtist(data.id);
    const { fetchNextPage, hasNextPage, isFetchingNextPage } = useArtistAlbuns(
        data.id,
        0,
        50,
    );
    const [refreshing, setRefreshing] = useState(false);

    const mainColor = selectAlbumColor(palette).hex;

    const scrollY = useSharedValue(0);

    const HEADER_MAX_HEIGHT = 420; // Tamanho total da área do gradiente
    const HEADER_MIN_HEIGHT = insets.top + 50;

    const loadMoreAlbuns = useCallback(() => {
        if (hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    const onScroll = useAnimatedScrollHandler(
        (event) => {
            scrollY.value = event.contentOffset.y;

            const distanceFromEnd =
                event.contentSize.height -
                (event.contentOffset.y + event.layoutMeasurement.height);

            if (distanceFromEnd < 400) {
                runOnJS(loadMoreAlbuns)();
            }
        },
        [loadMoreAlbuns],
    );

    return (
        <View style={styles.container}>
            <FixedHeader
                data={data}
                mainColor={mainColor}
                scrollY={scrollY}
                type="artist"
            />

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
                            Platform.OS === "android" ? 24 + insets.top : 0
                        }
                        progressBackgroundColor="#282828"
                        colors={["#8065ef", "#8065ef"]}
                        style={{
                            borderWidth: 0.5,
                            borderColor: "#56595D",
                        }}
                    />
                }
            >
                <Header
                    maxHeight={HEADER_MAX_HEIGHT}
                    data={data}
                    palette={palette}
                />

                <ArtistData data={data} />

                <ArtistAlbuns data={data} />

                <View style={{ height: 124 }} />
            </Animated.ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#161718",
    },
    gradientContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 0,
    },
    fixedTopBar: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "#1c494f",
        zIndex: 10,
        alignItems: "center",
        justifyContent: "center",
        borderBottomWidth: 1,
        borderBottomColor: "rgba(255,255,255,0.05)",
    },
    favoriteBtn: {
        position: "absolute",
        right: 16,
        zIndex: 11,
        width: 40,
        height: 40,
        justifyContent: "center",
    },
    fixedTitle: { color: "#fff", fontSize: 16, fontWeight: "bold" },
    backButton: {
        position: "absolute",
        left: 16,
        zIndex: 11,
        width: 40,
        height: 40,
        justifyContent: "center",
    },

    textDefault: {
        color: "#eee", // A cor clara para o seu modo escuro
        fontSize: 14,
    },
    title: {
        color: "#989898",
        fontSize: 12,
        fontWeight: "bold",
    },
    sec: {
        backgroundColor: "#212223",
        padding: 16,
        borderRadius: 12,
        gap: 4,
    },
});