import TextDefault from "@/components/core/text-core";
import EditBannerBg from "@/components/profile/edit/edit-banner-bg";
import BannerBg from "@/components/profile/header/banner-bg";
import ProfileHeaderBG from "@/components/profile/profile-header-bg";
import { PenIcon } from "@solar-icons/react-native/bold/pen";
import { SquircleView } from "expo-squircle-view";
import { ComponentProps } from "react";
import {
    Image,
    Pressable,
    StyleSheet,
    useWindowDimensions,
    View,
} from "react-native";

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
    banner: string;
    onPickBanner: () => void;
    setBannerNull: () => void;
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
    banner,
    onPickBanner,
    setBannerNull,
}: EditProfileHeaderProps) {
    const { width } = useWindowDimensions();
    const imageSize = width * 0.22;

    return (
        <>
            {/* <ProfileHeaderBG avatar_url={avatar} palette={palette} /> */}

            <View style={styles.header}>
                <SquircleView
                    cornerSmoothing={100}
                    preserveSmoothing={true}
                    style={styles.main}
                >
                    <EditBannerBg
                        avatar_url={avatar}
                        banner_url={banner}
                        palette={palette!}
                        onPickBanner={onPickBanner}
                        setBannerNull={setBannerNull}
                    />
                    <View
                        style={{
                            alignItems: "flex-start",
                            // backgroundColor: "orange",
                            padding: 16,
                            flex: 1,
                        }}
                    >
                        <TextDefault style={styles.name}>{name} </TextDefault>
                        <TextDefault style={styles.username}>
                            @{username}
                        </TextDefault>
                        <View
                            style={{
                                flexDirection: "row",
                                gap: 16,
                                marginTop: 8,
                            }}
                        >
                            <View style={{ flexDirection: "column" }}>
                                <TextDefault style={styles.textDefault}>
                                    0
                                </TextDefault>
                                <TextDefault style={styles.textCaption}>
                                    reviews
                                </TextDefault>
                            </View>
                            <View style={{ flexDirection: "column" }}>
                                <TextDefault style={styles.textDefault}>
                                    0
                                </TextDefault>
                                <TextDefault style={styles.textCaption}>
                                    Seguindo
                                </TextDefault>
                            </View>
                            <View style={{ flexDirection: "column" }}>
                                <TextDefault style={styles.textDefault}>
                                    0
                                </TextDefault>
                                <TextDefault style={styles.textCaption}>
                                    Seguidores
                                </TextDefault>
                            </View>
                        </View>
                        <View style={styles.followButton}>
                            <TextDefault
                                style={{ color: "#eee", fontWeight: "bold" }}
                            >
                                Seguir
                            </TextDefault>
                        </View>
                    </View>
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
                                    borderRadius: imageSize * 0.38,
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
                                <PenIcon size={12} color="#eee" />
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
                </SquircleView>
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
    main: {
        width: "100%",
        backgroundColor: "#212223",
        borderRadius: 24,
        overflow: "hidden",
        alignItems: "flex-start",
        flexDirection: "row",
        paddingTop: 124,
    },
    wrapper: {
        alignItems: "center",
        justifyContent: "flex-start",
        position: "relative",
        flexDirection: "column",
        marginBottom: 28,
        padding: 16,
    },
    penBadge: {
        position: "absolute",
        bottom: 8,
        right: -12,
        backgroundColor: "#8065ef",
        width: 24,
        height: 24,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
    },
    pronouns: {
        position: "absolute",
        bottom: 0,
        zIndex: 10,
        // marginTop: 4,
        backgroundColor: "#8065ef",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    pronounsText: {
        color: "#eee",
        fontSize: 10,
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
    textDefault: {
        color: "#eee", // A cor clara para o seu modo escuro
        fontSize: 14,
        fontWeight: "bold",
    },
    textCaption: {
        color: "#b9b9b9", // A cor clara para o seu modo escuro
        fontSize: 12,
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
