import Button from "@/components/button";
import TextDefault from "@/components/core/text-core";
import { useFocusEffect, useRouter } from "expo-router";
import { ReactNode, useCallback, useState } from "react";
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function OnboardingStep({
    step,
    children,
    onNext,
    nextDisabled,
    nextLabel = "Próximo",
}: {
    step: number;
    children: ReactNode;
    onNext: () => void;
    nextDisabled?: boolean;
    nextLabel?: string;
}) {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    useFocusEffect(
        useCallback(() => {
            return () => Keyboard.dismiss();
        }, []),
    );

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
                <View
                    style={[
                        styles.container,
                        {
                            paddingTop: insets.top + 24,
                            paddingBottom: insets.bottom + 16,
                        },
                    ]}
                >
                    <View style={styles.header}>
                        <View style={styles.progress}>
                            <View
                                style={[
                                    styles.progressFill,
                                    { width: `${step * 20}%` },
                                ]}
                            />
                        </View>
                        <TextDefault style={styles.count}>{step}/5</TextDefault>
                        <TextDefault style={styles.subtitle}>
                            Vamos começar definindo seu perfil
                        </TextDefault>
                    </View>

                    <View style={styles.content}>{children}</View>

                    <View style={styles.footer}>
                        {step > 1 && (
                            <View style={{ flex: 1 }}>
                                <Button
                                    onPress={() => router.back()}
                                    type="back"
                                >
                                    Voltar
                                </Button>
                            </View>
                        )}
                        <View style={{ flex: 1 }}>
                            <Button
                                onPress={onNext}
                                disabled={nextDisabled}
                                style={{ opacity: nextDisabled ? 0.4 : 1 }}
                            >
                                {nextLabel}
                            </Button>
                        </View>
                    </View>
                </View>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}

export function OnboardingTitle({ children }: { children: ReactNode }) {
    return <TextDefault style={styles.title}>{children}</TextDefault>;
}

export function OnboardingInput({
    prefix,
    ...props
}: TextInputProps & { prefix?: string }) {
    const [isFocused, setIsFocused] = useState(false);
    return (
        <View style={styles.inputContainer}>
            {prefix ? <Text style={styles.prefix}>{prefix}</Text> : null}
            <TextInput
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholderTextColor="#9f9f9f"
                {...props}
                style={[
                    styles.input,
                    isFocused && { borderBottomColor: "#8065ef" },
                ]}
            />
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 32,
        backgroundColor: "#161718",
    },
    header: {
        alignItems: "center",
        gap: 12,
    },
    progress: {
        width: "80%",
        height: 4,
        borderRadius: 2,
        overflow: "hidden",
        backgroundColor: "#333",
    },
    progressFill: {
        height: "100%",
        borderRadius: 2,
        backgroundColor: "#8065ef",
    },
    count: {
        color: "#bfbfbf",
    },
    subtitle: {
        fontSize: 16,
        fontWeight: "500",
        color: "#eee",
        textAlign: "center",
    },
    content: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
    },
    footer: {
        flexDirection: "row",
        gap: 12,
    },
    back: {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "#8065ef",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#eee",
        textAlign: "center",
    },
    inputContainer: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
    },
    prefix: {
        color: "#7b7b7b",
        fontSize: 16,
        marginLeft: 12,
    },
    input: {
        flex: 1,
        fontSize: 16,
        fontFamily: "Walsheim",
        borderBottomWidth: 1,
        borderBottomColor: "#a6a6a6",
        fontWeight: "400",
        padding: 12,
        color: "#eee",
        textAlign: "center",
    },
});