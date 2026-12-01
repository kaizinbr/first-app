import TextDefault from "@/components/core/text-core";
import ProfileHeaderBG from "@/components/profile/profile-header-bg";
import { PenIcon } from "@solar-icons/react-native/bold/pen";
import { SquircleView } from "expo-squircle-view";
import { ComponentProps } from "react";
import { Image, Pressable, StyleSheet, useWindowDimensions, View } from "react-native";

interface EditProfileHeaderProps {
    avatar: string;
    name: string;
    username: string;
    pronouns: string;
    palette: ComponentProps<typeof ProfileHeaderBG>["palette"];
    onPickAvatar: () => void;
    reviewsCount?: number;
    followingCount?: number;
    followersCount?: number;
}

export default function EditProfileHeader({
    avatar,
    name,
    username,
    pronouns,
    palette,
    onPickAvatar,
    reviewsCount = 0,
    followingCount = 0,
    followersCount = 0,
}: EditProfileHeaderProps) {
    const { width } = useWindowDimensions();
    const imageSize = width * 0.35;

    return (
        <>
            <ProfileHeaderBG avatar_url={avatar} palette={palette} />

            <View style={styles.header}>
                <View style={styles.wrapper}>
                    <Pressable
                        style={{ position: "relative", cursor: "pointer" }}
                        onPress={onPickAvatar}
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

                    {pronouns ? (
                        <View style={styles.pronouns}>
                            <TextDefault style={styles.pronounsText}>
                                {pronouns}
                            </TextDefault>
                        </View>
                    ) : null}
                </View>

                <TextDefault style={styles.name}>{name} </TextDefault>
                <TextDefault style={styles.username}>@{username}</TextDefault>

                <View style={{ flexDirection: "row", gap: 16, marginTop: 8 }}>
                    <TextDefault style={styles.counter}>
                        {reviewsCount} reviews
                    </TextDefault>
                    <TextDefault style={styles.counter}>
                        {followingCount} seguindo
                    </TextDefault>
                    <TextDefault style={styles.counter}>
                        {followersCount} seguidores
                    </TextDefault>
                </View>

                <View style={styles.followButton}>
                    <TextDefault style={{ color: "#eee", fontWeight: "bold" }}>
                        Seguir
                    </TextDefault>
                </View>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    header: {
        padding: 16,
        paddingTop: 112,
        paddingBottom: 32,
        width: "100%",
        alignItems: "center",
    },
    wrapper: {
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        flexDirection: "column",
        marginBottom: 28,
    },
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
    pronouns: {
        position: "absolute",
        bottom: -20,
        zIndex: 10,
        marginTop: 4,
        backgroundColor: "#8065ef",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    pronounsText: {
        color: "#eee",
        fontSize: 12,
        fontWeight: "bold",
    },
    name: {
        fontWeight: "bold",
        color: "#eee",
        fontSize: 18,
    },
    username: {
        color: "#b9b9b9",
        fontSize: 14,
    },
    counter: {
        color: "#eee",
        fontSize: 14,
    },
    followButton: {
        marginTop: 16,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 9999,
        borderWidth: 1,
        borderColor: "#8065ef",
        backgroundColor: "#8065ef",
    },
});