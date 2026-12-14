import { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
    useSharedValue,
    withTiming,
    useAnimatedStyle,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { BlurView, BlurTargetView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";

export function CarouselBackdrop({
    colors,
    currentIndex,
    height = 400,
    blurIntensity = 60,
    backgroundColor = "#000",
}: {
    colors?: { darkVibrant: string; lightVibrant: string; textColor: string }[];
    currentIndex: number;
    height?: number | string;
    blurIntensity?: number;
    backgroundColor?: string;
}) {
    const [displayedIndex, setDisplayedIndex] = useState(currentIndex);
    const [previousIndex, setPreviousIndex] = useState(currentIndex);
    const fadeAnim = useSharedValue(1);

    useEffect(() => {
        if (currentIndex !== displayedIndex) {
            setPreviousIndex(displayedIndex);
            setDisplayedIndex(currentIndex);
            fadeAnim.set(0);
            fadeAnim.set(
                withTiming(1, { duration: 500 }, (finished) => {
                    if (finished) {
                        scheduleOnRN(setPreviousIndex, currentIndex);
                    }
                }),
            );
        }
    }, [currentIndex]);

    const foregroundStyle = useAnimatedStyle(() => ({
        opacity: fadeAnim.get(),
    }));

    const targetRef = useRef<any | null>(null);

    return (
        <View style={[styles.backdrop, { height }]} pointerEvents="none">
            <BlurTargetView style={{ height, width: "100%" }} ref={targetRef}>
                <LinearGradient
                    colors={[
                            colors?.[displayedIndex]?.darkVibrant ?? backgroundColor,
                            "transparent",
                    ]}
                    style={[styles.gradient, { height }]}
                />
                <Animated.View
                    style={[StyleSheet.absoluteFill, foregroundStyle]}
                >
                    <LinearGradient
                        colors={[
                            colors?.[displayedIndex]?.darkVibrant ?? backgroundColor,
                            "transparent",
                        ]}
                        style={[styles.gradient, { height }]}
                    />
                </Animated.View>
            </BlurTargetView>

            {/* <BlurView
                style={[StyleSheet.absoluteFill, { height }]}
                intensity={blurIntensity}
                tint="dark"
                blurMethod="dimezisBlurView"
                blurTarget={targetRef}
            /> */}

            {/* <LinearGradient
                colors={[backgroundColor, "transparent"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={[StyleSheet.absoluteFill, { height }]}
            /> */}
        </View>
    );
}
const styles = StyleSheet.create({
    backdrop: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        overflow: "hidden",
    },
    gradient: {
        width: "100%",
    },
});