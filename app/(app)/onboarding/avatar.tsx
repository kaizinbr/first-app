import TextDefault from "@/components/core/text-core";
import OnboardingStep, {
    OnboardingTitle,
} from "@/components/onboarding/onboarding-step";
import { useAvatarPicker } from "@/hooks/use-avatar-picker";
import { useOnboardingStore } from "@/lib/stores/onboarding-store";
import { PenIcon } from "@solar-icons/react-native/bold/pen";
import { useRouter } from "expo-router";
import { SquircleView } from "expo-squircle-view";
import { useEffect } from "react";
import {
    Image,
    Pressable,
    StyleSheet,
    useWindowDimensions,
    View,
} from "react-native";

export default function OnboardingAvatar() {
    const router = useRouter();
    const { width } = useWindowDimensions();
    const imageSize = width * 0.4;

    const storedAvatar = useOnboardingStore((state) => state.avatar);
    const setStoredAvatar = useOnboardingStore((state) => state.setAvatar);
    const { avatar, avatarAsset, pickImage } = useAvatarPicker(storedAvatar);

    useEffect(() => {
        if (avatarAsset) setStoredAvatar(avatar, avatarAsset);
    }, [avatar, avatarAsset, setStoredAvatar]);

    return (
        <OnboardingStep
            step={4}
            onNext={() => router.push("/onboarding/lastfm")}
        >
            <OnboardingTitle>Adicione uma foto de perfil</OnboardingTitle>
            <Pressable
                onPress={pickImage}
                style={{ position: "relative", cursor: "pointer" }}
            >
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
                <View style={styles.penBadge}>
                    <PenIcon size={18} color="#eee" />
                </View>
            </Pressable>
            <TextDefault style={styles.hint}>
                Toque na foto para escolher outra
            </TextDefault>
        </OnboardingStep>
    );
}

const styles = StyleSheet.create({
    penBadge: {
        position: "absolute",
        bottom: 8,
        right: -12,
        backgroundColor: "#8065ef",
        width: 36,
        height: 36,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
    },
    hint: {
        color: "#9f9f9f",
        fontSize: 13,
    },
});