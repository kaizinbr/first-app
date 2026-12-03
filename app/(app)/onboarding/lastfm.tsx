import TextDefault from "@/components/core/text-core";
import OnboardingStep, {
    OnboardingInput,
    OnboardingTitle,
} from "@/components/onboarding/onboarding-step";
import { useOnboardingStore } from "@/lib/stores/onboarding-store";
import { useRouter } from "expo-router";
import { StyleSheet } from "react-native";

export default function OnboardingLastfm() {
    const router = useRouter();
    const lastfmUsername = useOnboardingStore((state) => state.lastfmUsername);
    const setLastfmUsername = useOnboardingStore(
        (state) => state.setLastfmUsername,
    );

    return (
        <OnboardingStep
            step={5}
            nextLabel={lastfmUsername ? "Próximo" : "Pular"}
            onNext={() => router.push("/onboarding/preview")}
        >
            <OnboardingTitle>Vincule seu Last.fm</OnboardingTitle>
            <TextDefault style={styles.description}>
                Mostre no seu perfil o que você está ouvindo agora. Você pode
                fazer isso depois.
            </TextDefault>
            <OnboardingInput
                prefix="@"
                value={lastfmUsername}
                onChangeText={(text) =>
                    setLastfmUsername(
                        text.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 15),
                    )
                }
                placeholder="Seu usuário do Last.fm"
                maxLength={15}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                onSubmitEditing={() => router.push("/onboarding/preview")}
            />
        </OnboardingStep>
    );
}

const styles = StyleSheet.create({
    description: {
        color: "#9f9f9f",
        fontSize: 14,
        textAlign: "center",
    },
});