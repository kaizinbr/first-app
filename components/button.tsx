import { useRouter, Href } from "expo-router";
import TextDefault from "@/components/core/text-core";
import {
    Pressable,
    PressableProps,
    StyleSheet,
    Text,
    ActivityIndicator,
} from "react-native";

import { SquircleView } from "expo-squircle-view";

export default function Button({
    children,
    route,
    style,
    loading,
    type,
    ...props
}: PressableProps & {
    children: string;
    route?: Href;
    loading?: boolean;
    type?: "back";
}) {
    const router = useRouter();

    const handlePress = () => {
        if (route) {
            router.navigate(route);
        }
    };

    return (
        <SquircleView
            cornerSmoothing={100}
            preserveSmoothing={true}
            style={[styles.buttonWrap]}
        >
            <Pressable
                style={(state) => [
                    styles.button,
                    state.pressed && styles.pressed,
                    typeof style === "function" ? style(state) : style,
                    type === "back" && {
                        backgroundColor: "transparent",
                        borderWidth: 1,
                        borderColor: "#8065ef",
                        borderRadius: 16,
                    },
                ]}
                onPress={handlePress}
                disabled={loading}
                {...props}
            >
                {loading ? (
                    <ActivityIndicator size="small" color="#fff" />
                ) : (
                    <TextDefault style={styles.text}>{children}</TextDefault>
                )}
            </Pressable>
        </SquircleView>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#8065ef",
        padding: 16,
        width: "100%",
        alignItems: "center",
        cursor: "pointer",
    },
    buttonWrap: {
        backgroundColor: "transparent",
        borderRadius: 16,
        width: "100%",
        overflow: "hidden",
    },
    text: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
    pressed: {
        opacity: 0.75,
    },
});
