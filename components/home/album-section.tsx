import TextDefault from "@/components/core/text-core";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
    Image,
    StyleSheet,
    TouchableOpacity,
    View
} from "react-native";
import { getColors } from "react-native-image-colors";
import { getPalette, getColor } from "expo-color-thief-native";

import { Palette, ReviewWithAlbum } from "@/lib/types";

import { selectRightColor } from "@/lib/util/selectRightColor";
import { selectBackgroundColor } from "@/lib/util/selectRightColor";

interface GradientCardProps {
    image: string;
    value: string;
    subtitle?: number;
    onPress?: () => void;
    editor?: boolean;
    review: ReviewWithAlbum;
}

export function AlbumCard({
    image,
    value,
    subtitle,
    onPress,
    editor,
    review,
}: GradientCardProps) {
    const Wrapper = onPress ? TouchableOpacity : View;

    const [colors, setColors] = useState<Palette | any>(null);
    const [dominantColor, setDominantColor] = useState<string | null>(null);

    const imgSize = editor ? 80 : 120;

    useEffect(() => {
        const fetchColors = async () => {
            try {
                // const result = await getColors(image, {
                //     fallback: "#000",
                //     cache: true,
                //     key: image,
                // });
                // setColors(result);

                // const color = await getColor(image);
                // setDominantColor(color!.hex);
                
                const testPalette = await getPalette(image, { quality: 10 });
                // console.log("Palette:", selectBackgroundColor(testPalette));

                setDominantColor(selectBackgroundColor(testPalette).background);
            } catch (error) {
                console.error("Error fetching colors:", error);
            }
        };
        fetchColors();
        // setColors(colors);
    }, []);

    return (
        <Wrapper style={{ marginTop: 12 }} activeOpacity={0.8}>
            {dominantColor ? (
                <LinearGradient
                    colors={[dominantColor || "#282b30", "#282b30"]}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={{
                        padding: 12,
                        borderRadius: 24,
                        borderWidth: 1,
                        borderColor: "#333",
                        flexDirection: "row",
                        overflow: "hidden",
                    }}
                >
                    <Image
                        source={{ uri: image }}
                        style={{
                            width: imgSize,
                            height: imgSize,
                            borderRadius: 16,
                            objectFit: "cover",
                        }}
                    />
                    <View style={{ marginLeft: 12, flexShrink: 1 }}>
                        {editor && (
                            <TextDefault
                                style={{
                                    color: "#e9eaeb",
                                    fontSize: 12,
                                    marginBottom: 4,
                                }}
                            >
                                Avaliação
                            </TextDefault>
                        )}
                        <TextDefault
                            style={{
                                color: "#eee",
                                fontSize: 24,
                                fontWeight: 800,
                                fontFamily: "Walsheim",
                                marginTop: 8,
                            }}
                        >
                            {value}
                        </TextDefault>
                        {!editor && (
                            <>
                                <TextDefault
                                    numberOfLines={2}
                                    style={[styles.cardTitle]}
                                >
                                    {review.album.name}
                                </TextDefault>
                                <TextDefault
                                    numberOfLines={1}
                                    style={{
                                        marginTop: 4,
                                        color: "#d1d5db",
                                        fontSize: 12,
                                    }}
                                >
                                    {review.album.artists
                                        .map((artist) => artist.name)
                                        .join(", ")}
                                </TextDefault>
                            </>
                        )}
                        {subtitle !== undefined && subtitle !== null && (
                            <TextDefault
                                style={{
                                    marginTop: 4,
                                    color: "#d1d5db",
                                    fontSize: 12,
                                }}
                            >
                                {subtitle} músicas
                            </TextDefault>
                        )}
                    </View>
                </LinearGradient>
            ) : (
                <View style={styles.albumSection} />
            )}
        </Wrapper>
    );
}

const styles = StyleSheet.create({
    albumSection: {
        flex: 1,
        height: 144,
        width: "100%",
        marginTop: 12,
        borderRadius: 14,
        backgroundColor: "#282828",
    },

    cardTitle: {
        fontWeight: 500,
        color: "#eee",
        marginTop: 4,
    },
});
