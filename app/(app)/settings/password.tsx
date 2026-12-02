import api from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Palette, UserProfile } from "@/lib/types";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    View,
} from "react-native";

import { LockPasswordIcon } from "@solar-icons/react-native/bold/lock-password";
import { PasswordIcon } from "@solar-icons/react-native/bold/password";
import { AltArrowLeftIcon } from "@solar-icons/react-native/linear/alt-arrow-left";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import TextDefault from "@/components/core/text-core";
import UnlinkGoogleBtn from "@/components/settings/unlink-google-btn";
import { LinearGradient } from "expo-linear-gradient";
import Animated from "react-native-reanimated";
import { SquircleView } from "expo-squircle-view";
import StatusBar from "@/components/core/status-bar";
import BackBtn from "@/components/core/back-btn";
import {
    useCurrentUser,
    useCurrentUserAccount,
    useCurrentUserExtra,
} from "@/lib/queries/current-user-profile";

export default function PasswordSettings() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const { data, isLoading } = useCurrentUser();
    const { data: accountData, isLoading: isAccountLoading } =
        useCurrentUserAccount();
    const { data: extraData, isLoading: isExtraLoading } =
        useCurrentUserExtra();

    const [loading, setLoading] = useState(true);
    const [accounts, setAccounts] = useState<any>(null);

    useEffect(() => {
        const fetchProfileData = async () => {
            try {
                const baccounts = await authClient.listAccounts();
                console.log("ACCOUNTS", baccounts);
                setAccounts(baccounts);

                setLoading(false);
            } catch (error) {
                console.error("Error fetching profile data:", error);
                setLoading(false);
            }
        };
        fetchProfileData();
    }, []);

    return (
        <>
            <StatusBar />
            <BackBtn />
            {loading || isAccountLoading || isExtraLoading || isLoading ? (
                <View style={styles.overlay}>
                    <ActivityIndicator size="large" color="#8065ef" />
                </View>
            ) : null}
            {accounts && (
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                >
                    <View
                        style={[
                            styles.container,
                            { marginTop: insets.top + 32 },
                        ]}
                    >
                        {accounts.data.some(
                            (account: any) => account.providerId === "google",
                        ) ? (
                            <UnlinkGoogleBtn
                                setAccounts={setAccounts}
                                accounts={accounts}
                            />
                        ) : null}

                        {accounts.data.some(
                            (account: any) =>
                                account.providerId === "credential",
                        ) ? (
                            <>
                                <SquircleView
                                    cornerSmoothing={100}
                                    preserveSmoothing={true}
                                    style={[styles.btnWrap]}
                                >
                                    <Pressable
                                        onPress={() =>
                                            router.push(
                                                "/(app)/settings/change-password",
                                            )
                                        }
                                        style={[styles.btnBg]}
                                    >
                                        <LockPasswordIcon
                                            size={24}
                                            color="#eee"
                                        />
                                        <TextDefault style={styles.btnText}>
                                            Alterar minha senha
                                        </TextDefault>
                                    </Pressable>
                                </SquircleView>
                                <SquircleView
                                    cornerSmoothing={100}
                                    preserveSmoothing={true}
                                    style={[styles.btnWrap]}
                                >
                                    <Pressable
                                        onPress={() =>
                                            router.push(
                                                "/(app)/settings/forgot-password",
                                            )
                                        }
                                        style={[styles.btnBg]}
                                    >
                                        <LockPasswordIcon
                                            size={24}
                                            color="#eee"
                                        />
                                        <TextDefault style={styles.btnText}>
                                            Esqueci minha senha
                                        </TextDefault>
                                    </Pressable>
                                </SquircleView>
                            </>
                        ) : (
                            <SquircleView
                                cornerSmoothing={100}
                                preserveSmoothing={true}
                                style={[styles.btnWrap]}
                            >
                                <Pressable
                                    onPress={() =>
                                        router.push(
                                            "/(app)/settings/set-password",
                                        )
                                    }
                                    style={[styles.btnBg]}
                                >
                                    <PasswordIcon size={24} color="#eee" />
                                    <TextDefault style={styles.btnText}>
                                        Definir senha
                                    </TextDefault>
                                </Pressable>
                            </SquircleView>
                        )}

                        {/* {loading ? (
                    <View style={styles.overlay}>
                        <ActivityIndicator size="large" color="#8065ef" />
                    </View>
                ) : null}
                {profileData && userData && accountData && (
                    <Password
                        data={profileData}
                        userData={userData}
                        accountData={accountData}
                    />
                )} */}
                    </View>
                </KeyboardAvoidingView>
            )}
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "flex-start",
        padding: 16,
        gap: 12,
    },
    overlay: {
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        backgroundColor: "#161718",
        zIndex: 10,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    statusBarBg: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "transparent",
        zIndex: 10,
    },
    backButton: {
        position: "absolute",
        left: 16,
        zIndex: 11,
        width: 40,
        height: 40,
        justifyContent: "center",
    },
    btnWrap: {
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "#212223",
    },
    btnBg: {
        padding: 12,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    btnText: {
        color: "#eee",
        fontWeight: "600",
    },
});
