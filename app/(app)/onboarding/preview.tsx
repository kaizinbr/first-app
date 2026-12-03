import Button from "@/components/button";
import TextDefault from "@/components/core/text-core";
import ProfileHeaderBG from "@/components/profile/profile-header-bg";
import api from "@/lib/api";
import { useCurrentUser } from "@/lib/queries/current-user-profile";
import { useOnboardingStore } from "@/lib/stores/onboarding-store";
import uploadImageToVercel from "@/lib/util/uploadImage";
import usePalette from "@/lib/util/usePalette";
import { useRouter } from "expo-router";
import { SquircleView } from "expo-squircle-view";
import { useState } from "react";
import {
    Alert,
    Image,
    StyleSheet,
    useWindowDimensions,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function OnboardingPreview() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { width } = useWindowDimensions();
    const imageSize = width * 0.35;
    const [saving, setSaving] = useState(false);

    const { refetch: refetchCurrentUser } = useCurrentUser();

    const name = useOnboardingStore((state) => state.name);
    const username = useOnboardingStore((state) => state.username);
    const pronouns = useOnboardingStore((state) => state.pronouns);
    const avatar = useOnboardingStore((state) => state.avatar);
    const avatarAsset = useOnboardingStore((state) => state.avatarAsset);
    const lastfmUsername = useOnboardingStore((state) => state.lastfmUsername);

    const { data: palette } = usePalette(avatar, { quality: 10 });

    const saveProfile = async () => {
        try {
            setSaving(true);

            let uploadedUrl = avatar;
            if (avatarAsset) {
                uploadedUrl = await uploadImageToVercel(avatarAsset);
            }

            const response = await api.put("/me", {
                name,
                username,
                pronouns,
                avatar: uploadedUrl,
                lastfm: lastfmUsername || undefined,
            });

            if (!response.data) {
                throw new Error("Unexpected response from server");
            }

            await refetchCurrentUser();
            router.replace("/(app)/(tabs)/(ahome)");
        } catch (error) {
            console.error("Error updating profile:", error);
            Alert.alert(
                "Erro ao atualizar perfil",
                "Não foi possível salvar suas informações.",
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <View style={styles.container}>
            {palette ? (
                <ProfileHeaderBG avatar_url={avatar} palette={palette} />
            ) : null}

            <View style={[styles.header, { paddingTop: insets.top + 96 }]}>
                <View style={styles.wrapper}>
                    <SquircleView
                        style={{
                            width: imageSize,
                            height: imageSize,
                            overflow: "hidden",
                            borderRadius: imageSize * 0.36,
                            backgroundColor: "#bbb",
                        }}
                        cornerSmoothing={100}
                        preserveSmoothing={true}
                    >
                        <Image
                            source={{ uri: avatar || undefined }}
                            style={{
                                width: "100%",
                                height: "100%",
                                backgroundColor: "#bbb",
                            }}
                        />
                    </SquircleView>

                    {pronouns ? (
                        <View style={styles.pronouns}>
                            <TextDefault style={styles.pronounsText}>
                                {pronouns}
                            </TextDefault>
                        </View>
                    ) : null}
                </View>

                <TextDefault style={styles.name}>{name}</TextDefault>
                <TextDefault style={styles.username}>@{username}</TextDefault>

                <View style={styles.counters}>
                    <TextDefault style={styles.counter}>0 reviews</TextDefault>
                    <TextDefault style={styles.counter}>0 seguindo</TextDefault>
                    <TextDefault style={styles.counter}>
                        0 seguidores
                    </TextDefault>
                </View>

                <SquircleView
                    cornerSmoothing={100}
                    preserveSmoothing={true}
                    style={styles.editPill}
                >
                    <TextDefault style={styles.editPillText}>
                        Editar perfil
                    </TextDefault>
                </SquircleView>

                {lastfmUsername ? (
                    <SquircleView
                        cornerSmoothing={100}
                        preserveSmoothing={true}
                        style={styles.lastfm}
                    >
                        <TextDefault style={styles.lastfmText}>
                            @{lastfmUsername} no Last.fm
                        </TextDefault>
                    </SquircleView>
                ) : null}
            </View>

            <View
                style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}
            >
                <Button onPress={saveProfile} loading={saving}>
                    Confirmar
                </Button>
                <Button
                    onPress={() => router.back()}
                    disabled={saving}
                    type="back"
                >
                    Voltar
                </Button>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        overflow: "hidden",
        backgroundColor: "#161718",
    },
    header: {
        paddingHorizontal: 16,
        width: "100%",
        alignItems: "center",
    },
    wrapper: {
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        flexDirection: "column",
        marginBottom: 28,
    },
    pronouns: {
        position: "absolute",
        bottom: -20,
        zIndex: 10,
        backgroundColor: "#8065ef",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    pronounsText: {
        color: "#eee",
        fontSize: 12,
        fontWeight: "bold",
    },
    name: {
        fontWeight: "bold",
        color: "#eee",
        fontSize: 18,
    },
    username: {
        color: "#b9b9b9",
        fontSize: 14,
        marginTop: 4,
    },
    counters: {
        flexDirection: "row",
        gap: 16,
        marginTop: 12,
    },
    counter: {
        color: "#eee",
        fontSize: 14,
    },
    editPill: {
        marginTop: 16,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 9999,
        backgroundColor: "#8065ef",
    },
    editPillText: {
        color: "#eee",
        fontWeight: "bold",
    },
    lastfm: {
        marginTop: 12,
        backgroundColor: "rgba(128, 101, 239, 0.2)",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
    },
    lastfmText: {
        color: "#eee",
        fontSize: 12,
    },
    footer: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        paddingHorizontal: 32,
        gap: 12,
    },
    back: {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "#8065ef",
    },
});