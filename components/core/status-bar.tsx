import TextDefault from "@/components/core/text-core";
import { AltArrowLeftIcon } from "@solar-icons/react-native/outline/alt-arrow-left";
import { LinearGradient } from "expo-linear-gradient";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function StatusBar() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const FIXED_BAR_HEIGHT = insets.top + 50;

    const openLink = async (url: string) => {
        await Linking.openURL(url);
    };

    return (
        <>
            <View
                style={[
                    styles.statusBarBg,
                    {
                        height: insets.top + 24,
                    },
                ]}
                pointerEvents="none"
            >
                <LinearGradient
                    colors={["#161718", "transparent"]}
                    style={StyleSheet.absoluteFill}
                />
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 16,
        padding: 16,
        width: "100%",
    },
    statusBarBg: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "transparent",
        zIndex: 10,
    },

    textDefault: {
        color: "#eee",
        fontSize: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 8,
    },
    paragraph: {
        marginBottom: 12,
        lineHeight: 22,
    },
    boldText: {
        fontWeight: "700",
        color: "#eee",
    },
    linkText: {
        color: "#eee",
    },
    underlineText: {
        textDecorationLine: "underline",
        color: "#eee",
        fontWeight: "700",
    },
    section: {
        backgroundColor: "#212223",
        padding: 16,
        borderRadius: 12,
        overflow: "hidden",
    },
    backButton: {
        position: "absolute",
        left: 16,
        zIndex: 11,
        width: 40,
        height: 40,
        justifyContent: "center",
    },
});
