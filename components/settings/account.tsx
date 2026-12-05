import { AvatarNoPress } from "@/components/core/avatar";
import { UserProfile } from "@/lib/types";
import { AltArrowLeftIcon } from "@solar-icons/react-native/outline/alt-arrow-left";
import { useRouter } from "expo-router";
import {
    Pressable,
    StyleSheet,
    View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SquircleView } from "expo-squircle-view";
import TextDefault from "@/components/core/text-core";
import BackBtn from "@/components/core/back-btn";
import StatusBar from "@/components/core/status-bar";

export default function Account({
    data,
    userData,
    accountData,
}: {
    data: UserProfile;
    userData: any;
    accountData: any;
}) {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const FIXED_BAR_HEIGHT = insets.top + 50;

    return (
        <View style={[styles.container, { paddingTop: FIXED_BAR_HEIGHT }]}>
            <BackBtn />
            <StatusBar />

            <SquircleView cornerSmoothing={100} preserveSmoothing={true} style={styles.section}>
                <View style={styles.button}>
                    <AvatarNoPress data={data} size={48} />
                    <View style={{ flex: 1 }}>
                        <TextDefault
                            style={[styles.textDefault, { fontWeight: "bold" }]}
                        >
                            {data.name}
                        </TextDefault>
                        <TextDefault
                            style={[styles.textDefault, { opacity: 0.6 }]}
                        >
                            @{data.username}
                        </TextDefault>
                    </View>
                </View>
            </SquircleView>
            <SquircleView cornerSmoothing={100} preserveSmoothing={true} style={[styles.section, { padding: 16 }]}>
                <TextDefault style={[styles.textDefault, styles.title]}>
                    ID de usuário
                </TextDefault>
                <TextDefault style={[styles.textDefault]}>
                    {data.id}
                </TextDefault>
                <TextDefault
                    style={[
                        styles.textDefault,
                        styles.title,
                        { marginTop: 16 },
                    ]}
                >
                    Email
                </TextDefault>
                <TextDefault style={[styles.textDefault]}>
                    {userData.email}
                </TextDefault>
                <TextDefault
                    style={[
                        styles.textDefault,
                        styles.title,
                        { marginTop: 16 },
                    ]}
                >
                    Email verificado
                </TextDefault>
                <TextDefault style={[styles.textDefault]}>
                    {userData.email_verified ? "Sim" : "Não"}
                </TextDefault>
                <TextDefault
                    style={[
                        styles.textDefault,
                        styles.title,
                        { marginTop: 16 },
                    ]}
                >
                    Senha definida
                </TextDefault>
                <TextDefault style={[styles.textDefault]}>
                    {accountData.password ? "Sim" : "Não"}
                </TextDefault>
                <TextDefault
                    style={[
                        styles.textDefault,
                        styles.title,
                        { marginTop: 16 },
                    ]}
                >
                    Conta criada em
                </TextDefault>
                <TextDefault style={[styles.textDefault]}>
                    {new Date(data.created_at).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                    })}
                </TextDefault>
            </SquircleView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 16,
        padding: 16,
        width: "100%",
    },

    textDefault: {
        color: "#eee", // A cor clara para o seu modo escuro
        fontSize: 16,
    },
    title: {
        color: "#989898",
        fontSize: 14,
        fontWeight: "bold",
    },
    section: {
        backgroundColor: "#212223",
        padding: 0,
        borderRadius: 18,
        overflow: "hidden",
    },
    button: {
        backgroundColor: "transparent",
        padding: 16,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    divider: {
        height: 1,
        backgroundColor: "#2c2d2e",
        marginHorizontal: 16,
    },
    backButton: {
        position: "absolute",
        left: 16,
        zIndex: 11,
        width: 40,
        height: 40,
        justifyContent: "center",
        // backgroundColor: "rgba(255,255,255,0.05)",
    },
});
