import { useOnboardingStore } from "@/lib/stores/onboarding-store";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function OnboardingLayout() {
    const ready = useOnboardingStore((state) => state.ready);
    const load = useOnboardingStore((state) => state.load);
    const reset = useOnboardingStore((state) => state.reset);

    useEffect(() => {
        load();
        return reset;
    }, [load, reset]);

    return (
        <>
            <Stack
                screenOptions={{
                    headerShown: false,
                    animation: "slide_from_right",
                    contentStyle: { backgroundColor: "#161718" },
                }}
            />
            {!ready && (
                <View
                    style={[
                        StyleSheet.absoluteFill,
                        {
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "#161718",
                        },
                    ]}
                >
                    <ActivityIndicator color="#8065ef" />
                </View>
            )}
        </>
    );
}