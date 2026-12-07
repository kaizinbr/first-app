import { AvatarNoPress } from "@/components/core/avatar";
import { authClient } from "@/lib/auth-client";
import { UserProfile } from "@/lib/types";
import { AltArrowLeftIcon } from "@solar-icons/react-native/outline/alt-arrow-left";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    Pressable,
    StyleSheet,
    View,
    ScrollView,
    RefreshControl,
    Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SquircleView } from "expo-squircle-view";
import TextDefault from "@/components/core/text-core";
import BackBtn from "@/components/core/back-btn";
import StatusBar from "@/components/core/status-bar";

import { Session } from "@/lib/types";
import SessionCard from "@/components/settings/sessions/session-card";

import ConfirmModal from "@/components/core/confirm-modal";

export default function Sessions({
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

    const [sessions, setSessions] = useState<any>([]);

    const FIXED_BAR_HEIGHT = insets.top + 50;
    const [refreshing, setRefreshing] = useState(false);

    const [currentSession, setCurrentSession] = useState<Session | null>(null);

    const [open, setOpen] = useState(false);

    const fetchSessions = async () => {
        try {
            const response = await authClient.listSessions();

            if (!response || !response.data) {
                console.error("Invalid response from listSessions:", response);
                return;
            }

            const ordenedSessions = response.data.sort((a, b) => {
                return b.expiresAt.getTime() - a.expiresAt.getTime();
            });

            setSessions(ordenedSessions);

            const { data } = await authClient.getSession();

            if (!data || !data.session) {
                console.error("No current session found.");
                return;
            }

            setCurrentSession(data.session);

            // console.log("sessions", session);
        } catch (error) {
            console.error("Error fetching sessions:", error);
        }
    };

    useEffect(() => {
        fetchSessions();
    }, []);

    const confirm = async () => {
        try {
            await authClient.revokeOtherSessions();
        } catch (error) {
            console.error("Error deleting sessions:", error);
        }
        setOpen(false);
        fetchSessions();
    }

    return (
        <>
            <BackBtn />
            <StatusBar />
            <ScrollView
                style={[styles.container]}
                contentContainerStyle={{
                    gap: 16,
                    paddingBottom: 64,
                    paddingTop: FIXED_BAR_HEIGHT,
                }}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                            setRefreshing(true);
                            fetchSessions();
                            setRefreshing(false);
                        }}
                        progressViewOffset={
                            Platform.OS === "android" ? 24 + insets.top : 0
                        }
                        progressBackgroundColor="#282828"
                        colors={["#8065ef", "#8065ef"]}
                        style={{
                            borderWidth: 0.5,
                            borderColor: "#56595D",
                        }}
                    />
                }
            >
                <SquircleView
                    cornerSmoothing={100}
                    preserveSmoothing={true}
                    style={styles.section}
                >
                    <View style={styles.button}>
                        <AvatarNoPress data={data} size={48} />
                        <View style={{ flex: 1 }}>
                            <TextDefault
                                style={[
                                    styles.textDefault,
                                    { fontWeight: "bold" },
                                ]}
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
                <SquircleView
                    cornerSmoothing={100}
                    preserveSmoothing={true}
                    style={styles.section}
                >
                    <Pressable style={styles.button}
                        onPress={() => {
                            setOpen(true);
                        }}
                    >
                        <View style={{ flex: 1 }}>
                            <TextDefault
                                style={[
                                    styles.textDefault,
                                    { fontWeight: "bold" },
                                ]}
                            >
                                Sair de todas as outras sessões
                            </TextDefault>
                            <TextDefault
                                style={[styles.textDefault, { opacity: 0.6 }]}
                            >
                                Desconecta todas as outras sessões, exceto a
                                atual
                            </TextDefault>
                        </View>
                    </Pressable>
                </SquircleView>
                {sessions.length > 0 ? (
                    <SquircleView
                        cornerSmoothing={100}
                        preserveSmoothing={true}
                        style={[styles.section]}
                    >
                        {sessions.map((session: Session) => (
                            <SessionCard
                                key={session.id}
                                session={session}
                                currentSession={currentSession}
                            />
                        ))}
                    </SquircleView>
                ) : (
                    <View
                        style={{
                            flex: 1,
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <TextDefault style={{ color: "#989898" }}>
                            Nenhuma sessão ativa encontrada.
                        </TextDefault>
                    </View>
                )}
            </ScrollView>

            <ConfirmModal
                visible={open}
                title={"Sair de todas as outras sessões"}
                message={
                    "Você tem certeza que deseja desconectar todas as outras sessões?"
                }
                confirmLabel="Confirmar"
                cancelLabel="Cancelar"
                confirmDestructive
                onConfirm={confirm}
                onCancel={() => setOpen(false)}
            />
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
