import { Pressable, StyleSheet, View } from "react-native";
import { AltArrowLeftIcon } from "@solar-icons/react-native/linear/alt-arrow-left";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function BackBtn() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    return (
        <Pressable
            onPress={() => router.back()}
            style={[styles.backButton, { top: insets.top + 4 }]}
        >
            <AltArrowLeftIcon
                style={{ left: -2 }}
                size={24}
                strokeWidth={3}
                color="#eee"
            />
        </Pressable>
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
        backgroundColor: "rgba(33,34,35,0.9)",
        alignItems: "center",
        borderRadius: 999,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
});
