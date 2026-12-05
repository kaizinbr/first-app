import { useEffect } from "react";
import { DimensionValue, StyleProp, ViewStyle } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";
import { SquircleView } from "expo-squircle-view";

export default function SkeletonBlock({
    width,
    height,
    radius = 12,
    style,
}: {
    width: DimensionValue;
    height: DimensionValue;
    radius?: number;
    style?: StyleProp<ViewStyle>;
}) {
    const opacity = useSharedValue(0.5);

    useEffect(() => {
        opacity.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    return (
        <Animated.View style={[animatedStyle, style]}>
            <SquircleView
                cornerSmoothing={100}
                style={{
                    width,
                    height,
                    borderRadius: radius,
                    backgroundColor: "#282828",
                }}
            />
        </Animated.View>
    );
}