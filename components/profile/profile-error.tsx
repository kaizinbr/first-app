import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SquircleView } from "expo-squircle-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import TextDefault from "@/components/core/text-core";
import GlassButton from "@/components/profile/glass-button";

export default function ProfileError({
    itsUser = false,
    onRetry,
}: {
    itsUser?: boolean;
    onRetry?: () => void;
}) {
    const insets = useSafeAreaInsets();

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: "#161718",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                paddingHorizontal: 32,
            }}
        >
            {itsUser ? null : (
                <View
                    style={{
                        position: "absolute",
                        top: insets.top + 8,
                        left: 16,
                    }}
                >
                    <GlassButton
                        onPress={() =>
                            router.canGoBack()
                                ? router.back()
                                : router.replace("/")
                        }
                    >
                        <Ionicons
                            name="chevron-back"
                            size={22}
                            color="#eeeeee"
                        />
                    </GlassButton>
                </View>
            )}

            <Ionicons name="alert-circle-outline" size={48} color="#8065ef" />
            <TextDefault
                style={{ color: "#eeeeee", fontSize: 16, textAlign: "center" }}
            >
                Erro ao carregar o perfil.
            </TextDefault>

            {onRetry ? (
                <Pressable onPress={onRetry} style={{ cursor: "pointer" }}>
                    <SquircleView
                        cornerSmoothing={100}
                        style={{
                            paddingHorizontal: 20,
                            paddingVertical: 12,
                            borderRadius: 20,
                            backgroundColor: "#8065ef",
                        }}
                    >
                        <TextDefault style={{ color: "#ffffff" }}>
                            Tentar novamente
                        </TextDefault>
                    </SquircleView>
                </Pressable>
            ) : null}
        </View>
    );
}