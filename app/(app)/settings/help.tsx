import TextDefault from "@/components/core/text-core";
import { AltArrowLeftIcon } from "@solar-icons/react-native/outline/alt-arrow-left";
import { LinearGradient } from "expo-linear-gradient";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SquircleView } from "expo-squircle-view";
import StatusBar from "@/components/core/status-bar";
import BackBtn from "@/components/core/back-btn";

export default function HelpPage() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const FIXED_BAR_HEIGHT = insets.top + 50;

    const openLink = async (url: string) => {
        await Linking.openURL(url);
    };

    return (
        <>
            <StatusBar />
            <BackBtn />
            <ScrollView
                style={[styles.container, { paddingTop: FIXED_BAR_HEIGHT }]}
                showsVerticalScrollIndicator={false}
            >
                <SquircleView cornerSmoothing={100} preserveSmoothing={true} style={[styles.section, { padding: 16 }]}>
                    <TextDefault style={[styles.textDefault, styles.title]}>
                        Contato
                    </TextDefault>

                    <TextDefault style={[styles.textDefault, styles.paragraph]}>
                        Para entrar em contato com o criador da plataforma para
                        remoção de algum conteúdo, LGPD ou algum motivo
                        específico, envie um e-mail para{" "}
                        <Text
                            style={styles.linkText}
                            onPress={() =>
                                openLink("mailto:kaizin@kaizin.work")
                            }
                        >
                            <Text style={styles.underlineText}>
                                kaizin@kaizin.work
                            </Text>
                        </Text>
                        .
                    </TextDefault>
                </SquircleView>
            </ScrollView>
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
        borderRadius: 18,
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
