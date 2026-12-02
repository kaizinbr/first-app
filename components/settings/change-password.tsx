import { UserProfile } from "@/lib/types";
import { AltArrowLeftIcon } from "@solar-icons/react-native/outline/alt-arrow-left";
import { UnreadIcon as Unread } from "@solar-icons/react-native/outline/unread";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    KeyboardAvoidingView,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PasswordInput } from "@/components/core/input-password";
import TextDefault from "@/components/core/text-core";

import { authClient } from "@/lib/auth-client";
import api from "@/lib/api";
import { SquircleView } from "expo-squircle-view";
import StatusBar from "@/components/core/status-bar";
import BackBtn from "@/components/core/back-btn";
import {
    useCurrentUser,
    useCurrentUserAccount,
    useCurrentUserExtra,
} from "@/lib/queries/current-user-profile";

export default function ChangePassword({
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

    const hasPassword = Array.isArray(accountData)
        ? accountData.some(
              (account: any) =>
                  account.providerId === "credential" && !!account.password,
          )
        : accountData?.providerId === "credential" && !!accountData?.password;
    const [step, setStep] = useState(hasPassword ? 0 : 3);

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");

    const [isCharOk, setIsCharOk] = useState(false);
    const [isLengthOk, setIsLengthOk] = useState(false);
    const [isSpecialCharOk, setIsSpecialCharOk] = useState(false);
    const [isEqual, setIsEqual] = useState(false);
    const [hasSpace, setHasSpace] = useState(false);

    const handleCheckPassword = (password: string) => {
        setIsLengthOk(password.length >= 8 && password.length <= 32);
        setIsCharOk(/[a-z]/.test(password) && /[A-Z]/.test(password));
        setIsSpecialCharOk(/[0-9!@#$%^&*(),.?":{}|<>]/.test(password));
        setHasSpace(/ /.test(password));
    };

    function handleCurrentPassword(value: string) {
        setCurrentPassword(value);
    }

    function handleChangePassword(value: string) {
        setNewPassword(value);
        handleCheckPassword(value);
    }

    function handleConfirmPassword(value: string) {
        setConfirmPassword(value);
    }

    useEffect(() => {
        if (newPassword === confirmPassword && newPassword.length > 0) {
            setIsEqual(true);
        } else {
            setIsEqual(false);
        }
    }, [newPassword, confirmPassword]);


    const handleResetPassword = async () => {
        if (!userData?.email) {
            console.error("User email not found");
            setMessage(
                "Email do usuário não encontrado. Verifique seu perfil.",
            );
            return;
        }

        if (
            currentPassword.length === 0 ||
            newPassword.length === 0 ||
            confirmPassword.length === 0
        ) {
            setMessage(
                "Por favor, preencha todos os campos de senha para redefinir.",
            );
            return;
        }

        const { data, error } = await authClient.changePassword({
            newPassword,
            currentPassword,
        });

        if (error) {
            console.error("Error requesting password reset:", error);
            setMessage(
                "Erro ao solicitar redefinição de senha. Verifique sua senha atual e tente novamente.",
            );
            return;
        }

        console.log("Password reset requested successfully:", data);

        setMessage("Senha redefinida com sucesso!");
    };

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
            <StatusBar />
            <BackBtn />

            <ScrollView
                contentContainerStyle={[
                    styles.container,
                    { paddingTop: FIXED_BAR_HEIGHT },
                ]}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <SquircleView
                    cornerSmoothing={100}
                    preserveSmoothing={true}
                    style={[styles.section, { padding: 16 }]}
                >
                    <TextDefault style={[styles.textDefault, styles.title]}>
                        Senha definida
                    </TextDefault>
                    <TextDefault style={[styles.textDefault]}>
                        {Array.isArray(accountData)
                            ? accountData.some(
                                  (account: any) =>
                                      account.providerId === "credential" &&
                                      !!account.password,
                              )
                                ? "Sim"
                                : "Não"
                            : accountData?.providerId === "credential" &&
                                !!accountData?.password
                              ? "Sim"
                              : "Não"}
                    </TextDefault>
                </SquircleView>

                <SquircleView
                    cornerSmoothing={100}
                    preserveSmoothing={true}
                    style={[styles.section, { padding: 16 }]}
                >
                    <TextDefault
                        style={[
                            styles.textDefault,
                            // styles.title,
                            { marginBottom: 16 },
                        ]}
                    >
                        Defina uma senha para sua conta.
                    </TextDefault>
                    <TextDefault
                        style={[
                            styles.textDefault,
                            // styles.title,
                            { marginBottom: 8 },
                        ]}
                    >
                        Parâmetros de senha:
                    </TextDefault>

                    {hasSpace && (
                        <View
                            style={{
                                flexDirection: "row",
                                gap: 4,
                                marginBottom: 4,
                            }}
                        >
                            <TextDefault
                                style={[
                                    styles.textDefault,
                                    { fontSize: 14 },
                                    { color: "#eee" },
                                ]}
                            >
                                Não pode conter espaços em branco!
                            </TextDefault>
                        </View>
                    )}

                    <View
                        style={{
                            flexDirection: "row",
                            gap: 4,
                            marginBottom: 4,
                        }}
                    >
                        <Unread
                            size={20}
                            color={isLengthOk ? "#4caf50" : "#eee"}
                        />
                        <TextDefault
                            style={[
                                styles.textDefault,
                                { fontSize: 14 },
                                { color: isLengthOk ? "#4caf50" : "#eee" },
                            ]}
                        >
                            Entre 8 e 32 caracteres
                        </TextDefault>
                    </View>

                    <View
                        style={{
                            flexDirection: "row",
                            gap: 4,
                            marginBottom: 4,
                        }}
                    >
                        <Unread
                            size={20}
                            color={isCharOk ? "#4caf50" : "#eee"}
                        />
                        <TextDefault
                            style={[
                                styles.textDefault,
                                { fontSize: 14 },
                                { color: isCharOk ? "#4caf50" : "#eee" },
                            ]}
                        >
                            Letras maiúsculas e minúsculas
                        </TextDefault>
                    </View>

                    <View
                        style={{
                            flexDirection: "row",
                            gap: 4,
                            marginBottom: 4,
                        }}
                    >
                        <Unread
                            size={20}
                            color={isSpecialCharOk ? "#4caf50" : "#eee"}
                        />
                        <TextDefault
                            style={[
                                styles.textDefault,
                                { fontSize: 14 },
                                { color: isSpecialCharOk ? "#4caf50" : "#eee" },
                            ]}
                        >
                            Pelo menos um número ou caractere especial
                        </TextDefault>
                    </View>

                    <View
                        style={{
                            flexDirection: "row",
                            gap: 4,
                            marginBottom: 16,
                        }}
                    >
                        <Unread
                            size={20}
                            color={isEqual ? "#4caf50" : "#eee"}
                        />
                        <TextDefault
                            style={[
                                styles.textDefault,
                                { fontSize: 14 },
                                { color: isEqual ? "#4caf50" : "#eee" },
                            ]}
                        >
                            As senhas devem ser iguais
                        </TextDefault>
                    </View>

                    {message ? (
                        <TextDefault
                            style={[
                                styles.textDefault,
                                { color: "#ff6b6b", marginBottom: 16 },
                            ]}
                        >
                            {message}
                        </TextDefault>
                    ) : null}

                    <View style={{ marginBottom: 16 }}>
                        <TextDefault
                            style={[
                                styles.textDefault,
                                styles.title,
                                { marginBottom: 4 },
                            ]}
                        >
                            Senha atual
                        </TextDefault>
                        <PasswordInput
                            placeholder="Senha atual"
                            value={currentPassword}
                            onChangeText={handleCurrentPassword}
                        />
                    </View>

                    <TextDefault
                        style={[
                            styles.textDefault,
                            styles.title,
                            { marginBottom: 4 },
                        ]}
                    >
                        Nova senha
                    </TextDefault>
                    <PasswordInput
                        placeholder="Nova senha"
                        value={newPassword}
                        onChangeText={handleChangePassword}
                    />
                    <TextDefault
                        style={[
                            styles.textDefault,
                            styles.title,
                            { marginBottom: 4, marginTop: 16 },
                        ]}
                    >
                        Confirmar senha
                    </TextDefault>
                    <PasswordInput
                        placeholder="Confirmar senha"
                        value={confirmPassword}
                        onChangeText={handleConfirmPassword}
                    />
                    <SquircleView
                        cornerSmoothing={100}
                        preserveSmoothing={true}
                        style={[
                            styles.buttonWrap,
                            {
                                marginTop: 16,
                            },
                        ]}
                    >
                        <Pressable
                            onPress={handleResetPassword}
                            style={[
                                styles.button,
                                {
                                    backgroundColor: "#8065ef",
                                    opacity:
                                        !isLengthOk ||
                                        !isCharOk ||
                                        !isSpecialCharOk ||
                                        !isEqual ||
                                        currentPassword.length === 0 ||
                                        hasSpace
                                            ? 0.6
                                            : 1,
                                },
                            ]}
                            disabled={
                                !isLengthOk ||
                                !isCharOk ||
                                !isSpecialCharOk ||
                                !isEqual ||
                                currentPassword.length === 0 ||
                                hasSpace
                            }
                        >
                            <TextDefault
                                style={[
                                    styles.textDefault,
                                    { color: "#fff", fontWeight: "bold" },
                                ]}
                            >
                                Salvar
                            </TextDefault>
                        </Pressable>
                    </SquircleView>
                </SquircleView>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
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
    buttonWrap: {
        backgroundColor: "transparent",
        borderRadius: 16,
        overflow: "hidden",
    },
    button: {
        backgroundColor: "transparent",
        padding: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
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
    input: {
        marginBottom: 16,
    },
});