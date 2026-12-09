import * as React from "react";
import { Image, View } from "react-native";
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";

export default function VinylRecord({
    size,
    albumArtUri,
    spinning = true,
    offset = 0.55,
}: {
    size: number;
    albumArtUri: string;
    spinning?: boolean;
    offset?: number;
}) {
    const rotation = useSharedValue(0);

    React.useEffect(() => {
        if (spinning) {
            rotation.value = withRepeat(
                withTiming(rotation.value + 360, {
                    duration: 3200,
                    easing: Easing.linear,
                }),
                -1,
                false,
            );
        } else {
            rotation.value = withTiming(rotation.value, { duration: 300 });
        }
    }, [spinning]);

    const spinStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotation.value}deg` }],
    }));

    const labelSize = size * 0.38;
    const grooveCount = 14;
    const outerGrooveRadius = size / 2 - 8;
    const innerGrooveRadius = labelSize / 2 + 10;
    const grooveStep = (outerGrooveRadius - innerGrooveRadius) / grooveCount;

    return (
        <View
            style={{
                width: size,
                height: size,
                position: "absolute",
                right: -size * offset,
            }}
        >
            <Animated.View style={[{ width: size, height: size }, spinStyle]}>
                <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                    <Defs>
                        <RadialGradient
                            id="vinylBody"
                            cx="50%"
                            cy="50%"
                            r="50%"
                        >
                            <Stop offset="0%" stopColor="#2b2b2e" />
                            <Stop offset="70%" stopColor="#141416" />
                            <Stop offset="100%" stopColor="#060607" />
                        </RadialGradient>
                    </Defs>
                    <Circle
                        cx={size / 2}
                        cy={size / 2}
                        r={size / 2 - 2}
                        fill="url(#vinylBody)"
                        stroke="#000"
                        strokeWidth={2}
                    />
                    {Array.from({ length: grooveCount }).map((_, index) => (
                        <Circle
                            key={index}
                            cx={size / 2}
                            cy={size / 2}
                            r={outerGrooveRadius - index * grooveStep}
                            fill="none"
                            stroke="rgba(255,255,255,0.05)"
                            strokeWidth={1}
                        />
                    ))}
                    <Circle
                        cx={size / 2}
                        cy={size / 2}
                        r={labelSize / 2 + 3}
                        fill="#0a0a0a"
                    />
                </Svg>
                <Image
                    source={{ uri: albumArtUri }}
                    style={{
                        position: "absolute",
                        top: size / 2 - labelSize / 2,
                        left: size / 2 - labelSize / 2,
                        width: labelSize,
                        height: labelSize,
                        borderRadius: labelSize / 2,
                    }}
                />
                <View
                    style={{
                        position: "absolute",
                        top: size / 2 - 3,
                        left: size / 2 - 3,
                        width: 6,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: "#000",
                    }}
                />
            </Animated.View>
            <LinearGradient
                pointerEvents="none"
                colors={[
                    "rgba(255,255,255,0.22)",
                    "rgba(255,255,255,0)",
                    "rgba(255,255,255,0)",
                ]}
                start={{ x: 0.15, y: 0.1 }}
                end={{ x: 0.75, y: 0.9 }}
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                }}
            />
        </View>
    );
}
