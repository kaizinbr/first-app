import { Pressable, Text, View, StyleSheet, Image } from "react-native";
import TextDefault from "@/components/core/text-core";
import { useRouter } from "expo-router";
import { AvatarNoPress } from "@/components/core/avatar";

import { useUserFollowCheck } from "@/lib/queries/user";

export default function UserCards({
    data,
}: {
    data: {
        id: string;
        username: string;
        name: string;
        avatar_url: string;
    };
}) {
    const router = useRouter();

    const { data: isFollowing, isLoading: isFollowCheckLoading } = useUserFollowCheck(data.id);
    // console.log("isFollowing:", isFollowing, "isFollowCheckLoading:", isFollowCheckLoading);    

    const handlePress = () => {
        router.navigate(`/user/${data.id}`);
    };
    return (
        <Pressable
            style={({ pressed }) => [
                styles.btnMain,
                pressed && styles.pressedBtnMain,
            ]}
            onPress={handlePress}
        >
            <AvatarNoPress data={data} size={44} />
            <View style={styles.btnTextWrapper}>
                <TextDefault style={styles.btnText}>{data.name}</TextDefault>
                <TextDefault style={styles.btnSubtext}>@{data.username}</TextDefault>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    btnMain: {
        backgroundColor: "transparent",
        width: "100%",
        paddingVertical: 12,
        paddingHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    pressedBtnMain: {
        backgroundColor: "#1e1e1e",
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    btnText: {
        fontWeight: "bold",
        color: "#eee",
    },
    btnSubtext: {
        color: "#6d6d6d",
        fontSize: 12,
        fontWeight: "bold",
    },
    btnTextWrapper: {
        flex: 1,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 9999,
        backgroundColor: "#ccc",
    },
    image: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: "#ccc",
    },
});
