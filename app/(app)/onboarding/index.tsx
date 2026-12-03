import OnboardingStep, {
    OnboardingInput,
    OnboardingTitle,
} from "@/components/onboarding/onboarding-step";
import { useOnboardingStore } from "@/lib/stores/onboarding-store";
import { useRouter } from "expo-router";

export default function OnboardingName() {
    const router = useRouter();
    const name = useOnboardingStore((state) => state.name);
    const setName = useOnboardingStore((state) => state.setName);

    return (
        <OnboardingStep
            step={1}
            nextDisabled={!name.trim()}
            onNext={() => router.push("/onboarding/username")}
        >
            <OnboardingTitle>Qual é o seu nome?</OnboardingTitle>
            <OnboardingInput
                value={name}
                onChangeText={setName}
                placeholder="Digite seu nome"
                returnKeyType="next"
                onSubmitEditing={() => {
                    if (name.trim()) router.push("/onboarding/username");
                }}
            />
        </OnboardingStep>
    );
}
