import TextDefault from "@/components/core/text-core";
import OnboardingStep, {
    OnboardingInput,
    OnboardingTitle,
} from "@/components/onboarding/onboarding-step";
import api from "@/lib/api";
import { useOnboardingStore } from "@/lib/stores/onboarding-store";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function OnboardingUsername() {
    const router = useRouter();
    const username = useOnboardingStore((state) => state.username);
    const setUsername = useOnboardingStore((state) => state.setUsername);
    const initialLowername = useOnboardingStore(
        (state) => state.initialLowername,
    );

    const {
        data: usedUsernames,
        isFetching,
        isError,
    } = useQuery({
        queryKey: ["usernames"],
        staleTime: 0,
        queryFn: async (): Promise<string[]> => {
            const response = await api.get("/users/usernames");
            const usernames = response.data?.usernames ?? [];
            return usernames
                .map(
                    (item: { lowername?: string; username?: string }) =>
                        item.lowername || item.username?.toLowerCase(),
                )
                .filter((item: string | undefined): item is string =>
                    Boolean(item),
                );
        },
    });

    const lowername = username.toLowerCase();
    let status: "idle" | "format" | "loading" | "failed" | "taken" | "available" =
        "available";

    if (!username) {
        status = "idle";
    } else if (!/^[a-zA-Z0-9._]+$/.test(username)) {
        status = "format";
    } else if (isFetching) {
        status = "loading";
    } else if (isError) {
        status = "failed";
    } else if (
        lowername !== initialLowername &&
        usedUsernames?.includes(lowername)
    ) {
        status = "taken";
    }

    const isValid = status === "available";

    return (
        <OnboardingStep
            step={2}
            nextDisabled={!isValid}
            onNext={() => router.push("/onboarding/pronouns")}
        >
            <OnboardingTitle>Escolha um nome de usuário</OnboardingTitle>
            <OnboardingInput
                prefix="@"
                value={username}
                onChangeText={(text) =>
                    setUsername(text.replace(/[^a-zA-Z0-9._]/g, "").slice(0, 20))
                }
                placeholder="Digite seu nome de usuário"
                maxLength={20}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                onSubmitEditing={() => {
                    if (isValid) router.push("/onboarding/pronouns");
                }}
            />
            <View style={styles.feedback}>
                <View style={{ flex: 1 }}>
                    {status === "format" && (
                        <TextDefault style={[styles.message, styles.error]}>
                            Use apenas letras, números, underscore (_) e ponto
                            (.).
                        </TextDefault>
                    )}
                    {status === "loading" && (
                        <TextDefault style={styles.message}>
                            Validando disponibilidade do username...
                        </TextDefault>
                    )}
                    {status === "failed" && (
                        <TextDefault style={[styles.message, styles.error]}>
                            Não foi possível validar a disponibilidade do
                            username.
                        </TextDefault>
                    )}
                    {status === "taken" && (
                        <TextDefault style={[styles.message, styles.error]}>
                            Esse username já está em uso.
                        </TextDefault>
                    )}
                    {status === "available" && (
                        <TextDefault style={[styles.message, styles.success]}>
                            Username disponível.
                        </TextDefault>
                    )}
                </View>
                <TextDefault style={styles.counter}>
                    {username.length}/20
                </TextDefault>
            </View>
        </OnboardingStep>
    );
}

const styles = StyleSheet.create({
    feedback: {
        width: "100%",
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
    },
    message: {
        color: "#9f9f9f",
        fontSize: 13,
    },
    error: {
        color: "#ff7b7b",
    },
    success: {
        color: "#6dd17f",
    },
    counter: {
        color: "#9f9f9f",
        fontSize: 12,
    },
});