import OnboardingStep, {
    OnboardingInput,
    OnboardingTitle,
} from "@/components/onboarding/onboarding-step";
import { useOnboardingStore } from "@/lib/stores/onboarding-store";
import { useRouter } from "expo-router";

export default function OnboardingPronouns() {
    const router = useRouter();
    const pronouns = useOnboardingStore((state) => state.pronouns);
    const setPronouns = useOnboardingStore((state) => state.setPronouns);

    return (
        <OnboardingStep
            step={3}
            onNext={() => router.push("/onboarding/avatar")}
        >
            <OnboardingTitle>
                Como você gostaria de ser referido? (opcional)
            </OnboardingTitle>
            <OnboardingInput
                value={pronouns}
                onChangeText={setPronouns}
                placeholder="Digite seus pronomes"
                returnKeyType="next"
                onSubmitEditing={() => router.push("/onboarding/avatar")}
            />
        </OnboardingStep>
    );
}