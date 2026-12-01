import TextDefault from "@/components/core/text-core";
import { AltArrowLeftIcon } from "@solar-icons/react-native/linear/alt-arrow-left";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
    Extrapolation,
    interpolate,
    SharedValue,
    useAnimatedStyle,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface EditProfileTopBarProps {
    scrollY: SharedValue<number>;
    canUpdate: boolean;
    onBack: () => void;
    onSave: () => void;
}

export default function EditProfileTopBar({
    scrollY,
    canUpdate,
    onBack,
    onSave,
}: EditProfileTopBarProps) {
    const insets = useSafeAreaInsets();

    const barHeight = insets.top + 50;
    const scrollDistance = 324 - barHeight;

    const topBarStyle = useAnimatedStyle(() => ({
        opacity: interpolate(
            scrollY.value,
            [scrollDistance - 40, scrollDistance],
            [0, 1],
            Extrapolation.CLAMP,
        ),
    }));

    return (
        <>
            <Pressable
                onPress={onBack}
                style={[styles.backButton, { top: insets.top + 4 }]}
            >
                <AltArrowLeftIcon
                    style={{ left: -2 }}
                    size={24}
                    color="#eee"
                    strokeWidth={3}
                />
            </Pressable>

            <Pressable
                onPress={onSave}
                style={[
                    styles.saveButton,
                    { top: insets.top + 4 },
                    !canUpdate && styles.disabledSaveButton,
                ]}
            >
                <TextDefault style={{ color: "#eee", fontWeight: "bold" }}>
                    Salvar
                </TextDefault>
            </Pressable>

            <Animated.View
                style={[
                    styles.fixedTopBar,
                    { height: barHeight, paddingTop: insets.top },
                    topBarStyle,
                ]}
                pointerEvents="none"
            >
                <View style={styles.titlePill}>
                    <TextDefault style={styles.fixedTitle} numberOfLines={1}>
                        Editar perfil
                    </TextDefault>
                </View>
            </Animated.View>
        </>
    );
}

const styles = StyleSheet.create({
    backButton: {
        position: "absolute",
        left: 16,
        zIndex: 11,
        width: 40,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#8065ef",
        borderRadius: 999,
        cursor: "pointer",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
    saveButton: {
        position: "absolute",
        right: 16,
        zIndex: 11,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#8065ef",
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 999,
        cursor: "pointer",
    },
    disabledSaveButton: {
        backgroundColor: "#555",
        opacity: 0.6,
    },
    fixedTopBar: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "transparent",
    },
    titlePill: {
        justifyContent: "center",
        alignItems: "center",
        height: 40,
        paddingHorizontal: 16,
        backgroundColor: "#8065ef",
        borderRadius: 999,
        maxWidth: 240,
    },
    fixedTitle: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center",
    },
});