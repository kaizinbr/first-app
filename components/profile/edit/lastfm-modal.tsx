import TextDefault from "@/components/core/text-core";
import { LastFmProfile } from "@/components/profile/edit/lastfm-card";
import api from "@/lib/api";
import { useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    Image,
    Modal,
    Pressable,
    StyleSheet,
    TextInput,
    View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";

interface LastFmModalProps {
    visible: boolean;
    onConfirm: (profile: LastFmProfile) => void;
    onCancel: () => void;
}

export default function LastFmModal({
    visible,
    onConfirm,
    onCancel,
}: LastFmModalProps) {
    const [query, setQuery] = useState("");
    const [result, setResult] = useState<LastFmProfile | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const requestId = useRef(0);

    useEffect(() => {
        if (!visible) return;
        requestId.current += 1;
        setQuery("");
        setResult(null);
        setError(null);
        setIsSearching(false);
    }, [visible]);

    const search = async () => {
        const username = query.trim().replace(/^@/, "");

        if (!username) {
            setError("Digite o seu usuário do Last.fm.");
            return;
        }

        requestId.current += 1;
        const currentRequest = requestId.current;

        setIsSearching(true);
        setError(null);
        setResult(null);

        try {
            const response = await api.get("/lastfm/profile", {
                params: { username },
            });
            if (currentRequest !== requestId.current) return;

            const profile = response.data as LastFmProfile;
            if (!profile?.name) {
                setError("Perfil não encontrado no Last.fm.");
                return;
            }

            setResult({
                realname: profile.realname,
                name: profile.name ?? null,
                avatar_url: profile.avatar_url ?? null,
                playcount: profile.playcount ?? null,
                country: profile.country ?? null,
                registered: profile.registered ?? null,
            });
        } catch (err: any) {
            if (currentRequest !== requestId.current) return;
            setError(
                err?.response?.status === 404
                    ? "parece que esse perfil não existe no Last.fm"
                    : "Não foi possível buscar o perfil. Tente novamente",
            );
        } finally {
            if (currentRequest === requestId.current) setIsSearching(false);
        }
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
            navigationBarTranslucent
            onRequestClose={onCancel}
        >
            <KeyboardAvoidingView behavior="padding" style={styles.overlay}>
                <Pressable
                    style={[StyleSheet.absoluteFill, { cursor: "pointer" }]}
                    onPress={onCancel}
                />

                <View style={styles.card}>
                    <TextDefault style={styles.title}>Last.fm</TextDefault>

                    {result ? (
                        <>
                            <TextDefault style={styles.description}>
                                Esse é o seu perfil?
                            </TextDefault>

                            <View style={styles.resultBox}>
                                {result.avatar_url ? (
                                    <Image
                                        source={{ uri: result.avatar_url }}
                                        style={styles.resultAvatar}
                                    />
                                ) : (
                                    <View
                                        style={[
                                            styles.resultAvatar,
                                            styles.avatarPlaceholder,
                                        ]}
                                    >
                                        <TextDefault
                                            style={styles.avatarLetter}
                                        >
                                            {result.name
                                                .charAt(0)
                                                .toUpperCase()}
                                        </TextDefault>
                                    </View>
                                )}
                                <View
                                    style={{ marginLeft: 8, flex: 1, gap: 4 }}
                                >
                                    <View
                                        style={{ flexDirection: "row", gap: 4 }}
                                    >
                                        <TextDefault
                                            style={styles.resultUsername}
                                        >
                                            {result.name}
                                        </TextDefault>
                                        <TextDefault
                                            style={styles.resultName}
                                            numberOfLines={1}
                                        >
                                            {result.realname}
                                        </TextDefault>
                                    </View>

                                    {result.registered && (
                                        <TextDefault
                                            style={styles.lastProfileSubText}
                                        >
                                            Entrou em{" "}
                                            {new Date(
                                                Number(result.registered) * 1000,
                                            ).toLocaleDateString("pt-BR", {
                                                day: "2-digit",
                                                month: "2-digit",
                                                year: "numeric",
                                            })}
                                        </TextDefault>
                                    )}
                                    {result.playcount && (
                                        <TextDefault
                                            style={styles.lastProfileSubText}
                                        >
                                            {Number(
                                                result.playcount,
                                            ).toLocaleString("pt-BR")}{" "}
                                            scrobbles
                                        </TextDefault>
                                    )}
                                </View>
                            </View>

                            <View style={styles.actions}>
                                <Pressable
                                    style={[styles.button, styles.secondary]}
                                    onPress={() => setResult(null)}
                                >
                                    <TextDefault style={styles.buttonText}>
                                        Não é esse
                                    </TextDefault>
                                </Pressable>
                                <Pressable
                                    style={[styles.button, styles.primary]}
                                    onPress={() => onConfirm(result)}
                                >
                                    <TextDefault style={styles.buttonText}>
                                        Confirmar
                                    </TextDefault>
                                </Pressable>
                            </View>
                        </>
                    ) : (
                        <>
                            <TextDefault style={styles.description}>
                                Digite seu usuário do Last.fm para conectar sua
                                conta.
                            </TextDefault>

                            <TextInput
                                style={styles.input}
                                placeholder="@usuario"
                                placeholderTextColor="#555"
                                value={query}
                                onChangeText={setQuery}
                                autoCapitalize="none"
                                autoCorrect={false}
                                autoFocus
                                maxLength={16}
                                returnKeyType="search"
                                onSubmitEditing={search}
                            />

                            {error ? (
                                <TextDefault style={styles.error}>
                                    {error}
                                </TextDefault>
                            ) : null}

                            <View style={styles.actions}>
                                <Pressable
                                    style={[styles.button, styles.secondary]}
                                    onPress={onCancel}
                                >
                                    <TextDefault style={styles.buttonText}>
                                        Cancelar
                                    </TextDefault>
                                </Pressable>
                                <Pressable
                                    style={[
                                        styles.button,
                                        styles.primary,
                                        isSearching && { opacity: 0.6 },
                                    ]}
                                    onPress={search}
                                    disabled={isSearching}
                                >
                                    {isSearching ? (
                                        <ActivityIndicator
                                            size="small"
                                            color="#eee"
                                        />
                                    ) : (
                                        <TextDefault style={styles.buttonText}>
                                            Buscar
                                        </TextDefault>
                                    )}
                                </Pressable>
                            </View>
                        </>
                    )}
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "center",
        padding: 24,
        backgroundColor: "rgba(0,0,0,0.6)",
    },
    card: {
        backgroundColor: "#212223",
        borderRadius: 24,
        padding: 20,
    },
    title: {
        color: "#eee",
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 8,
    },
    description: {
        color: "#989898",
        fontSize: 14,
        marginBottom: 16,
    },
    input: {
        width: "100%",
        fontSize: 16,
        padding: 12,
        borderRadius: 12,
        color: "#eee",
        backgroundColor: "#2b2c2d",
        fontFamily: "Walsheim",
    },
    error: {
        color: "#ff6b6b",
        marginTop: 8,
    },
    resultBox: {
        alignItems: "center",
        flexDirection: "row",
        padding: 16,
        borderRadius: 16,
        backgroundColor: "#2b2c2d",
    },
    resultAvatar: {
        width: 72,
        height: 72,
        borderRadius: 999,
        backgroundColor: "#bbb",
        marginBottom: 12,
    },
    avatarPlaceholder: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#8065ef",
    },
    avatarLetter: {
        color: "#eee",
        fontSize: 28,
        fontWeight: "bold",
    },
    resultName: {
        color: "#b9b9b9",
        fontSize: 16,
    },
    resultUsername: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#eee",
        paddingBottom: 4,
    },
    actions: {
        flexDirection: "row",
        gap: 12,
        marginTop: 20,
    },
    button: {
        flex: 1,
        height: 44,
        borderRadius: 999,
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
    },
    primary: {
        backgroundColor: "#8065ef",
    },
    secondary: {
        backgroundColor: "#3a3b3c",
    },
    buttonText: {
        color: "#eee",
        fontWeight: "bold",
    },
    lastProfileSubText: {
        fontSize: 14,
        color: "#eee",
        paddingVertical: 2,
        paddingHorizontal: 8,
        backgroundColor: "#484A4B",
        borderRadius: 8,
        alignSelf: "flex-start",
    },
});
