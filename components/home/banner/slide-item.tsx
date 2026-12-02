import React from "react";
import {
    ImageSourcePropType,
    type ImageStyle,
    type StyleProp,
    StyleSheet,
    Text,
    View,
    type ViewProps,
    Pressable,
} from "react-native";
import type { AnimatedProps } from "react-native-reanimated";
import Animated from "react-native-reanimated";
import { useRouter } from "expo-router";

import { useState, useEffect } from "react";
import { Image } from "expo-image";
import { getBannerColor } from "@/lib/util/workWithColors";
import { getColors } from "react-native-image-colors";
import { Palette } from "@/lib/types";
import { LinearGradient } from "expo-linear-gradient";
import TextDefault from "@/components/core/text-core";

import { SquircleView } from "expo-squircle-view";
import { getPalette } from "expo-color-thief-native";
import { selectBackgroundColor } from "@/lib/util/selectRightColor";

interface Props extends AnimatedProps<ViewProps> {
    item: any; // O objeto do álbum que acabamos de passar
    style?: StyleProp<ImageStyle>;
    index?: number;
    rounded?: boolean;
    source?: ImageSourcePropType;
    colorFill?: boolean;
}

export const SlideItem: React.FC<Props> = (props) => {
    const {
        item,
        style,
        index = 0,
        rounded = false,
        testID,
        colorFill = false,
        ...animatedViewProps
    } = props;

    const [palette, setPalette] = useState<Palette | any>(null);
    const [mainColor, setMainColor] = useState<string | null>(null);

    const router = useRouter();
    // console.log(item);

    useEffect(() => {
        const fetchColors = async () => {
            try {
                const result = await getColors(item.src, {
                    fallback: "#000",
                    cache: true,
                    key: item.src,
                });
                setPalette(result);

                const pal = await getPalette(item.src, { quality: 10 });
                setMainColor(selectBackgroundColor(pal).background);
            } catch (error) {
                console.error("Error fetching colors:", error);
            }
        };
        fetchColors();
    }, []);

    return (
        <>
            {mainColor && colorFill && (
                <SquircleView
                    cornerSmoothing={100}
                    preserveSmoothing={true}
                    style={[
                        {
                            flex: 1,
                            overflow: "hidden",
                            borderRadius: 32,
                            backgroundColor: mainColor,
                        },
                    ]}
                >
                    <Animated.View
                        testID={testID}
                        style={{
                            alignItems: "flex-start",
                            justifyContent: "flex-start",
                            backgroundColor: mainColor,
                            height: "100%",
                            width: "100%",
                        }}
                        {...animatedViewProps}
                    >
                        <Pressable
                            style={{
                                flex: 1,
                                width: "100%",
                                height: "100%",
                                alignItems: "flex-start",
                                justifyContent: "flex-start",
                                borderRadius: 24,
                                overflow: "hidden",
                            }}
                            onPress={() =>
                                router.push(`/album/${item.album_id}`)
                            }
                        >
                            <View
                                style={[
                                    styles.back,
                                    {
                                        backgroundColor: mainColor,
                                    },
                                ]}
                            />
                            <LinearGradient
                                colors={[mainColor, "transparent"]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={[styles.gradient]}
                            />
                            <Image
                                source={{ uri: item.src }}
                                style={styles.img}
                                contentFit="contain"
                            />
                            <View style={styles.overlay}>
                                <View style={styles.overlayTextContainer}>
                                    <TextDefault
                                        style={styles.titleText}
                                        numberOfLines={3}
                                        ellipsizeMode="tail"
                                    >
                                        {item.title}
                                    </TextDefault>
                                    <TextDefault style={styles.artistText}>
                                        {item.artist}
                                    </TextDefault>
                                </View>
                            </View>
                        </Pressable>
                    </Animated.View>
                </SquircleView>
            )}
        </>
    );
};

const styles = StyleSheet.create({
    back: {
        // width: "60%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",

        zIndex: 10,
    },
    gradient: {
        height: "100%",
        aspectRatio: 1.01 / 1,
        zIndex: 10,
        position: "absolute",
        right: 0,
    },
    img: {
        // width: "100%",
        height: "100%",
        aspectRatio: 1,
        position: "absolute",
        right: 0,
    },
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: "flex-end", // Joga o texto para a parte de baixo do banner
        padding: 20,
    },
    titleText: {
        color: "white",
        fontSize: 24,

        fontWeight: "bold",
        shadowColor: "rgba(0, 0, 0, 0.8)",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
    },
    artistText: {
        color: "#eeeeee",
        fontSize: 16,
        marginTop: 4,
        shadowColor: "rgba(0, 0, 0, 0.8)",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
    },
    overlayTextContainer: {
        // backgroundColor: "rgba(0, 0, 0, 0.4)", // Um fundo leve para leitura
        paddingVertical: 16,
        borderRadius: 10,
        width: "50%",
        zIndex: 20,
    },
    colorFill: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
});
