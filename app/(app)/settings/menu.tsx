import BackBtn from "@/components/core/back-btn";
import StatusBar from "@/components/core/status-bar";
import Menu from "@/components/settings/menu-main";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useCurrentUser, useCurrentUserAccount } from "@/lib/queries/current-user-profile";

export default function IndexSettings() {
    const { data, isLoading } = useCurrentUser();
    const { data: accountData, isLoading: isAccountLoading } = useCurrentUserAccount();

    // console.log("accountData", accountData);
    // console.log("data", data);

    return (
        <View style={styles.container}>
            <StatusBar />
            <BackBtn />
            {isLoading || isAccountLoading ? (
                <View style={styles.overlay}>
                    <ActivityIndicator size="large" color="#8065ef" />
                </View>
            ) : null}
            {data && (
                <Menu data={data} />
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
