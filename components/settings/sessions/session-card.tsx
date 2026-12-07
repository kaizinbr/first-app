import { AvatarNoPress } from "@/components/core/avatar";
import { authClient } from "@/lib/auth-client";
import { UserProfile } from "@/lib/types";
import { AltArrowLeftIcon } from "@solar-icons/react-native/outline/alt-arrow-left";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SquircleView } from "expo-squircle-view";
import TextDefault from "@/components/core/text-core";
import BackBtn from "@/components/core/back-btn";
import StatusBar from "@/components/core/status-bar";

import { LaptopMinimalisticIcon } from "@solar-icons/react-native/bold/laptop-minimalistic";
import { SmartphoneIcon } from "@solar-icons/react-native/bold/smartphone";
import { TrashBinMinimalisticIcon } from "@solar-icons/react-native/bold/trash-bin-minimalistic";

import { Session } from "@/lib/types";
import ConfirmModal from "@/components/core/confirm-modal";

export default function SessionCard({
    session,
    currentSession,
}: {
    session: Session;
    currentSession: Session | null;
}) {
    const router = useRouter();

    const [open, setOpen] = useState(false);

    const confirm = async () => {
        try {
            await authClient.revokeSession({
                token: session.token
            });
        }
        catch (error) {
            console.error("Error deleting session:", error);
        }
        setOpen(false);
    }

    return (
        <>
            <View style={[styles.container]}>
                <SquircleView
                    style={{
                        width: 48,
                        height: 48,
                        justifyContent: "center",
                        alignItems: "center",
                        backgroundColor: "#323334",
                        borderRadius: 12,
                    }}
                    cornerSmoothing={100}
                >
                    {session.userAgent?.includes("Windows") ? (
                        <LaptopMinimalisticIcon size={32} color="#8065ef" />
                    ) : (
                        <SmartphoneIcon size={32} color="#8065ef" />
                    )}
                </SquircleView>
                <View style={{ flex: 1, gap: 4 }}>
                    <View
                        style={{
                            // flex: 1,
                            gap: 4,
                            flexDirection: "row",
                            alignItems: "center",
                        }}
                    >
                        <TextDefault style={[styles.textDefault, styles.title]}>
                            IP {session.ipAddress}
                        </TextDefault>

                        {currentSession && currentSession.id === session.id && (
                            <TextDefault
                                style={[
                                    styles.textDefault,
                                    {
                                        paddingVertical: 2,
                                        paddingHorizontal: 8,
                                        borderRadius: 99,
                                        backgroundColor: "#8065ef",
                                    },
                                ]}
                            >
                                Atual
                            </TextDefault>
                        )}
                    </View>
                    <View
                        style={{
                            // flex: 1,
                            gap: 4,
                            flexDirection: "row",
                            alignItems: "center",
                        }}
                    >
                        <TextDefault style={[styles.textDefault]}>
                            Criada em{" "}
                            {new Date(session.createdAt).toLocaleDateString(
                                "pt-BR",
                                {
                                    day: "2-digit",
                                    month: "2-digit",
                                    year: "numeric",
                                },
                            )}
                        </TextDefault>
                        {/* <TextDefault style={[styles.textDefault, styles.title]}>
                        Expira em
                    </TextDefault>
                    <TextDefault style={[styles.textDefault]}>
                        {new Date(session.expiresAt).toLocaleDateString(
                            "pt-BR",
                            {
                                day: "2-digit",
                                month: "2-digit",
                                year: "numeric",
                            },
                        )}
                    </TextDefault> */}
                    </View>
                </View>

                <SquircleView
                    style={{
                        width: 48,
                        height: 48,
                        justifyContent: "center",
                        alignItems: "center",
                        backgroundColor: "#323334",
                        borderRadius: 12,
                    }}
                    cornerSmoothing={100}
                >
                    <Pressable onPress={() => setOpen(true)}>
                        <TrashBinMinimalisticIcon size={32} color="#ef4444" />
                    </Pressable>
                </SquircleView>
            </View>

            <ConfirmModal
                visible={open}
                title={"Desconectar sessão"}
                message={
                    "Você tem certeza que deseja desconectar esta sessão? Você precisará fazer login novamente nesta sessão para continuar usando o app."
                }
                confirmLabel="Desconectar"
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
        padding: 16,
        width: "100%",
        borderBottomColor: "#2c2d2e",
        borderBottomWidth: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },

    textDefault: {
        color: "#eee", // A cor clara para o seu modo escuro
        fontSize: 14,
    },
    title: {
        color: "#eee",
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
