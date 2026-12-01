import { ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LayoutChangeEvent, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
    SharedValue,
    useAnimatedReaction,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

interface SortableGridProps<T> {
    data: T[];
    keyExtractor: (item: T) => string;
    renderItem: (item: T) => ReactNode;
    onReorder: (data: T[]) => void;
    onDragStateChange?: (isDragging: boolean) => void;
    minItemSize?: number;
    gap?: number;
}

interface SortableItemProps {
    itemKey: string;
    positions: SharedValue<Record<string, number>>;
    activeKey: SharedValue<string | null>;
    columns: number;
    itemSize: number;
    gap: number;
    total: number;
    onDragStart: () => void;
    onDragEnd: () => void;
    children: ReactNode;
}

function buildPositions<T>(data: T[], keyExtractor: (item: T) => string) {
    const positions: Record<string, number> = {};
    data.forEach((item, index) => {
        positions[keyExtractor(item)] = index;
    });
    return positions;
}

function SortableItem({
    itemKey,
    positions,
    activeKey,
    columns,
    itemSize,
    gap,
    total,
    onDragStart,
    onDragEnd,
    children,
}: SortableItemProps) {
    const x = useSharedValue(0);
    const y = useSharedValue(0);
    const startX = useSharedValue(0);
    const startY = useSharedValue(0);
    const scale = useSharedValue(1);

    const step = itemSize + gap;

    // Move o item para o slot dele sempre que a posição no array mudar
    useAnimatedReaction(
        () => positions.value[itemKey],
        (index, previous) => {
            if (index === undefined || activeKey.value === itemKey) return;

            const targetX = (index % columns) * step;
            const targetY = Math.floor(index / columns) * step;

            if (previous === null || previous === undefined) {
                x.value = targetX;
                y.value = targetY;
                return;
            }

            x.value = withTiming(targetX, { duration: 200 });
            y.value = withTiming(targetY, { duration: 200 });
        },
        [columns, step],
    );

    const gesture = useMemo(
        () =>
            Gesture.Pan()
                .activateAfterLongPress(250)
                .onStart(() => {
                    activeKey.value = itemKey;
                    startX.value = x.value;
                    startY.value = y.value;
                    scale.value = withSpring(1.08);
                    scheduleOnRN(onDragStart);
                })
                .onUpdate((event) => {
                    x.value = startX.value + event.translationX;
                    y.value = startY.value + event.translationY;

                    const column = Math.min(
                        Math.max(Math.round(x.value / step), 0),
                        columns - 1,
                    );
                    const row = Math.max(Math.round(y.value / step), 0);
                    const target = Math.min(row * columns + column, total - 1);

                    const current = positions.value[itemKey];
                    if (target === current) return;

                    const previousPositions = positions.value;
                    const next: Record<string, number> = {};

                    for (const key in previousPositions) {
                        const position = previousPositions[key];
                        if (key === itemKey) {
                            next[key] = target;
                        } else if (
                            current < target &&
                            position > current &&
                            position <= target
                        ) {
                            next[key] = position - 1;
                        } else if (
                            current > target &&
                            position >= target &&
                            position < current
                        ) {
                            next[key] = position + 1;
                        } else {
                            next[key] = position;
                        }
                    }

                    positions.value = next;
                })
                .onFinalize(() => {
                    if (activeKey.value !== itemKey) return;

                    const index = positions.value[itemKey];
                    x.value = withTiming((index % columns) * step, {
                        duration: 150,
                    });
                    y.value = withTiming(Math.floor(index / columns) * step, {
                        duration: 150,
                    });
                    scale.value = withSpring(1);
                    activeKey.value = null;
                    scheduleOnRN(onDragEnd);
                }),
        [
            itemKey,
            columns,
            step,
            total,
            positions,
            activeKey,
            x,
            y,
            startX,
            startY,
            scale,
            onDragStart,
            onDragEnd,
        ],
    );

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: x.value },
            { translateY: y.value },
            { scale: scale.value },
        ],
        zIndex: activeKey.value === itemKey ? 10 : 0,
    }));

    return (
        <GestureDetector gesture={gesture}>
            <Animated.View
                style={[
                    {
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: itemSize,
                        height: itemSize,
                    },
                    animatedStyle,
                ]}
            >
                {children}
            </Animated.View>
        </GestureDetector>
    );
}

export default function SortableGrid<T>({
    data,
    keyExtractor,
    renderItem,
    onReorder,
    onDragStateChange,
    minItemSize = 70,
    gap = 8,
}: SortableGridProps<T>) {
    const [width, setWidth] = useState(0);

    const positions = useSharedValue<Record<string, number>>(
        buildPositions(data, keyExtractor),
    );
    const activeKey = useSharedValue<string | null>(null);

    const latest = useRef({ data, keyExtractor, onReorder, onDragStateChange });
    useEffect(() => {
        latest.current = { data, keyExtractor, onReorder, onDragStateChange };
    });

    // Só reseta as posições quando a lista muda de verdade (adicionou/removeu/reordenou)
    useEffect(() => {
        positions.value = buildPositions(data, latest.current.keyExtractor);
    }, [data, positions]);

    const handleDragStart = useCallback(() => {
        latest.current.onDragStateChange?.(true);
    }, []);

    const handleDragEnd = useCallback(() => {
        const {
            data: currentData,
            keyExtractor: getKey,
            onReorder: reorder,
            onDragStateChange: notify,
        } = latest.current;

        notify?.(false);

        const next = [...currentData].sort(
            (a, b) => positions.value[getKey(a)] - positions.value[getKey(b)],
        );

        if (next.some((item, index) => item !== currentData[index])) {
            reorder(next);
        }
    }, [positions]);

    const handleLayout = useCallback((event: LayoutChangeEvent) => {
        const nextWidth = event.nativeEvent.layout.width;
        setWidth((current) =>
            Math.abs(current - nextWidth) < 0.5 ? current : nextWidth,
        );
    }, []);

    const columns = Math.max(1, Math.floor((width + gap) / (minItemSize + gap)));
    const itemSize = (width - gap * (columns - 1)) / columns;
    const rows = Math.ceil(data.length / columns);
    const height = rows > 0 ? rows * itemSize + (rows - 1) * gap : 0;

    return (
        <View onLayout={handleLayout} style={{ width: "100%", height }}>
            {width > 0 &&
                data.map((item) => {
                    const key = keyExtractor(item);
                    return (
                        <SortableItem
                            key={key}
                            itemKey={key}
                            positions={positions}
                            activeKey={activeKey}
                            columns={columns}
                            itemSize={itemSize}
                            gap={gap}
                            total={data.length}
                            onDragStart={handleDragStart}
                            onDragEnd={handleDragEnd}
                        >
                            {renderItem(item)}
                        </SortableItem>
                    );
                })}
        </View>
    );
}