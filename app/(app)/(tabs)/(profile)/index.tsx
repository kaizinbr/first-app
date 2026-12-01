import ProfileTabs from "@/components/profile/profile-tabs";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useCurrentUser } from "@/lib/queries/current-user-profile";

export default function CurrentUser() {
    const { data, isLoading } = useCurrentUser();

    return (
        <View style={styles.container}>
            {isLoading ? (
                <View style={styles.overlay}>
                    <ActivityIndicator size="large" color="#8065ef" />
                </View>
            ) : (
                <ProfileTabs
                    data={data}
                    itsUser={true}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
    },
    overlay: {
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        backgroundColor: "#161718",
        zIndex: 10,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
});
