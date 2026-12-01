import TextDefault from "@/components/core/text-core";
import { ReactNode } from "react";
import { Pressable, StyleSheet, View } from "react-native";

interface EditProfileCardProps {
    title?: string;
    headerRight?: ReactNode;
    onPress?: () => void;
    children: ReactNode;
}

export default function EditProfileCard({
    title,
    headerRight,
    onPress,
    children,
}: EditProfileCardProps) {
    const content = (
        <>
            {title ? (
                <View style={styles.header}>
                    <TextDefault style={styles.title}>{title}</TextDefault>
                    {headerRight}
                </View>
            ) : null}
            {children}
        </>
    );

    return (
        <View style={styles.wrapper}>
            {onPress ? (
                <Pressable
                    style={[styles.card, { cursor: "pointer" }]}
                    onPress={onPress}
                >
                    {content}
                </Pressable>
            ) : (
                <View style={styles.card}>{content}</View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        backgroundColor: "transparent",
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    card: {
        backgroundColor: "#212223",
        padding: 16,
        borderRadius: 24,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    title: {
        color: "#989898",
        fontSize: 14,
        fontWeight: "bold",
    },
});