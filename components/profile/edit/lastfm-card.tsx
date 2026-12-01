import TextDefault from "@/components/core/text-core";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, View } from "react-native";

interface LastFmCardProps {
    profile: LastFmProfile;
    onRemove: () => void;
}

export interface LastFmProfile {
    realname: string | null;
    name: string;
    avatar_url: string | null;
    playcount: string | null;
    country: string | null;
    registered: string | null;
}

export default function LastFmCard({ profile, onRemove }: LastFmCardProps) {
    return (
        <View style={styles.bubble}>
            {profile.avatar_url ? (
                <Image
                    source={{ uri: profile.avatar_url }}
                    style={styles.avatar}
                />
            ) : (
                <View style={[styles.avatar, styles.avatarPlaceholder]}>
                    <TextDefault style={styles.avatarLetter}>
                        {profile.name?.charAt(0).toUpperCase()}
                    </TextDefault>
                </View>
            )}

            <View style={{ flex: 1 }}>
                <TextDefault style={styles.name} numberOfLines={1}>
                    {profile.name || profile.name}
                </TextDefault>
                {profile.name ? (
                    <TextDefault style={styles.realname} numberOfLines={1}>
                        {profile.realname}
                    </TextDefault>
                ) : null}
            </View>

            <Pressable
                onPress={onRemove}
                hitSlop={8}
                style={styles.removeButton}
            >
                <Ionicons name="close" size={18} color="#eee" />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    bubble: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        padding: 12,
        borderRadius: 16,
        backgroundColor: "#2b2c2d",
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 999,
        backgroundColor: "#bbb",
    },
    avatarPlaceholder: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#8065ef",
    },
    avatarLetter: {
        color: "#eee",
        fontSize: 18,
        fontWeight: "bold",
    },
    name: {
        color: "#eee",
        fontSize: 16,
        fontWeight: "bold",
    },
    realname: {
        color: "#b9b9b9",
        fontSize: 14,
    },
    removeButton: {
        width: 28,
        height: 28,
        borderRadius: 999,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#3a3b3c",
        cursor: "pointer",
    },
});