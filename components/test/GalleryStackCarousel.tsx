import { Dimensions, StyleSheet, View } from "react-native";
import Animated, {
    interpolate,
    Extrapolation,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    SharedValue,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { scheduleOnRN } from "react-native-worklets";
import { Image } from "expo-image";
import TextDefault from "@/components/core/text-core";

interface CarouselItem {
    id: string;
    src?: string;
    album_id?: string;
    title?: string;
    artist?: string;
    darkVibrant?: string;
    lightVibrant?: string;
    textColor?: string;
}

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const ITEM_WIDTH = SCREEN_WIDTH * 0.55;
const ITEM_HEIGHT = SCREEN_WIDTH * 0.55;
const ITEM_SPACING = 12;
const LEFT_MARGIN = 20;
const VISIBLE_STACK_COUNT = 6;
const STACK_OFFSET =
    (SCREEN_WIDTH - LEFT_MARGIN - ITEM_WIDTH) / (VISIBLE_STACK_COUNT - 1);

function GalleryCard({
    item,
    index,
    activeIndex,
    totalItems,
    onPressItem,
}: {
    item: CarouselItem;
    index: number;
    activeIndex: SharedValue<number>;
    totalItems: number;
    onPressItem?: (item: CarouselItem, index: number) => void;
}) {
    const pressScale = useSharedValue(1);

    const tapGesture = Gesture.Tap()
        .onBegin(() => {
            pressScale.set(withSpring(0.95));
        })
        .onEnd(() => {
            pressScale.set(withSpring(1));
            if (onPressItem) scheduleOnRN(onPressItem, item, index);
        })
        .onFinalize(() => {
            pressScale.set(withSpring(1));
        });

    const animatedStyle = useAnimatedStyle(() => {
        const diff = index - activeIndex.get();
        const galleryFactor = interpolate(
            activeIndex.get(),
            [0, 1],
            [1, 0],
            Extrapolation.CLAMP,
        );

        // Stack layout: fanned from left edge, progressively smaller
        const stackX = LEFT_MARGIN + index * STACK_OFFSET;
        const stackScale = Math.max(0.6, 1 - index * 0.06);

        // Carousel layout: centered, neighbors slightly smaller
        const centeredX =
            SCREEN_WIDTH / 2 -
            ITEM_WIDTH / 2 +
            diff * (ITEM_WIDTH + ITEM_SPACING);
        const centeredScale = interpolate(
            Math.abs(diff),
            [0, 1],
            [1, 0.85],
            Extrapolation.CLAMP,
        );

        // Blend between layouts
        const translateX =
            galleryFactor * stackX + (1 - galleryFactor) * centeredX;
        const scale =
            (galleryFactor * stackScale + (1 - galleryFactor) * centeredScale) *
            pressScale.get();

        return {
            transform: [{ translateX }, { scale }],
            zIndex: totalItems - index,
        };
    });

    const overlayStyle = useAnimatedStyle(() => {
        const diff = index - activeIndex.get();
        const absDiff = Math.abs(diff);
        const galleryFactor = interpolate(
            activeIndex.get(),
            [0, 1],
            [1, 0],
            Extrapolation.CLAMP,
        );

        const carouselDarkness = interpolate(
            absDiff,
            [0, 1, 2, 3],
            [0, 0.5, 0.7, 0.85],
            Extrapolation.CLAMP,
        );
        const stackDarkness = index === 0 ? 0 : 0.5;

        return {
            opacity: interpolate(
                galleryFactor,
                [0, 1],
                [carouselDarkness, stackDarkness],
                Extrapolation.CLAMP,
            ),
        };
    });

    const textStyle = useAnimatedStyle(() => {
    const diff = index - activeIndex.get();
    const absDiff = Math.abs(diff);

    const opacity = interpolate(
        absDiff,
        [0, 0.5, 1],
        [1, 0, 0],
        Extrapolation.CLAMP,
    );

    return {
        opacity,
    };
});

    return (
        <GestureDetector gesture={tapGesture}>
            <Animated.View style={[styles.wrapper, animatedStyle]}>
                <Animated.View style={[styles.card]}>
                    <Image
                        source={{ uri: item.src }}
                        style={styles.image}
                        contentFit="cover"
                    />
                    <Animated.View style={[styles.darkOverlay, overlayStyle]} />
                </Animated.View>
                <Animated.View style={[styles.text, textStyle]}>
                    <TextDefault style={styles.textTitle}>{item.title}</TextDefault>
                    <TextDefault style={styles.textArtist}>{item.artist}</TextDefault>
                </Animated.View>
            </Animated.View>
        </GestureDetector>
    );
}

export function GalleryStackCarousel({
    items,
    onIndexChange,
    onPressItem,
}: {
    items: CarouselItem[] | any[];
    onIndexChange?: (index: number) => void;
    onPressItem?: (item: CarouselItem, index: number) => void;
}) {
    const activeIndex = useSharedValue(0);
    const startIndex = useSharedValue(0);

    const panGesture = Gesture.Pan()
        .activeOffsetX([-10, 10])
        .failOffsetY([-10, 10])
        .onStart(() => {
            startIndex.set(activeIndex.get());
        })
        .onUpdate((e) => {
            const newIndex =
                startIndex.get() - e.translationX / (ITEM_WIDTH + ITEM_SPACING);
            activeIndex.set(Math.max(0, Math.min(items.length - 1, newIndex)));
        })
        .onEnd((e) => {
            const projected = activeIndex.get() - e.velocityX / 1000;
            const target = Math.max(
                0,
                Math.min(items.length - 1, Math.round(projected)),
            );
            activeIndex.set(withSpring(target));
            if (onIndexChange) scheduleOnRN(onIndexChange, target);
        });

    return (
        <GestureDetector gesture={panGesture}>
            <View style={{ height: ITEM_HEIGHT, width: SCREEN_WIDTH }}>
                {items.map((item, index) => (
                    <GalleryCard
                        key={item.id}
                        item={item}
                        index={index}
                        activeIndex={activeIndex}
                        totalItems={items.length}
                        onPressItem={onPressItem}
                    />
                ))}
            </View>
        </GestureDetector>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        position: "absolute",
        width: ITEM_WIDTH,
        gap: 4,
        alignItems: "center",
        // justifyContent: "center",
        backgroundColor: "transparent",
    },
    card: {
        // position: "absolute",
        width: ITEM_WIDTH,
        height: ITEM_HEIGHT,
        borderRadius: 12,
        borderCurve: "continuous",
        overflow: "hidden",
        // backgroundColor: "rgba(0,0,0,0.16)",
    },
    image: {
        width: ITEM_WIDTH,
        height: ITEM_HEIGHT,
    },
    text: {
        alignItems: "center",
        gap: 2,
        textAlign: "center",
    },
    textTitle: {
        fontWeight: "bold",
        textAlign: "center",
    },
    textArtist: {
        fontSize: 12,
        textAlign: "center",
    },
    darkOverlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "black",
    },
});
