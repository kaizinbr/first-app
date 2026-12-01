import { Text, View, StyleSheet, ScrollView, Pressable } from "react-native";
import { SquircleView } from "expo-squircle-view";
import { useRouter, Href, Link } from "expo-router";
import { Image } from "expo-image";
import { UserProfile } from "@/lib/types";

export default function Avatar({
    data,
    style,
    size,
}: {
    data: UserProfile;
    style?: any;
    size?: number;
}) {
    const router = useRouter();

    return (
        <SquircleView
            style={{
                width: size || 32,
                height: size || 32,
                borderRadius: (size || 32) * 0.36,
                overflow: "hidden",
            }}
            cornerSmoothing={100}
            preserveSmoothing={true}
        >
            <Pressable
                onPress={() =>
                    router.push({
                        pathname: "/user/[id]",
                        params: { id: data.id },
                    })
                }
                style={({ pressed }) => [
                    styles.main,
                    pressed && styles.mainPressed,
                    {
                        width: "100%",
                        height: "100%",
                    },
                ]}
            >
                <Image
                    source={{ uri: data.avatar_url! }}
                    style={[
                        styles.cardImage,
                        style,
                        {
                            width: "100%",
                            height: "100%",
                        },
                    ]}
                />
            </Pressable>
        </SquircleView>
    );
}

export function AvatarNoPress({
    data,
    style,
    size,
    focused,
    containerStyle,
}: {
    data: UserProfile | any;
    style?: any;
    size?: number;
    focused?: boolean;
    containerStyle?: any;
}) {
    return (
        <SquircleView
            style={[
                styles.main,
                {
                    width: size || 32,
                    height: size || 32,
                    borderRadius: (size || 32) * 0.36,
                    overflow: "hidden",
                },
                containerStyle,
            ]}
            cornerSmoothing={100}
            preserveSmoothing={true}
        >
            <Image
                source={{ uri: data.avatar_url! }}
                style={[
                    styles.cardImage,
                    style,
                    {
                        width: "100%",
                        height: "100%",
                        borderWidth: focused ? 2 : 0,
                        borderColor: focused ? "#8065ef" : "transparent",
                    },
                ]}
            />
        </SquircleView>
    );
}

const styles = StyleSheet.create({
    main: {
        backgroundColor: "transparent",
        borderRadius: 8,
    },
    mainPressed: {
        backgroundColor: "#1e1e1e",
    },
    cardImage: {
        width: 32,
        height: 32,
        backgroundColor: "#bbb",
        borderRadius: 32 * 0.306,
    },
});
