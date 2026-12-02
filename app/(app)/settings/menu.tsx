import BackBtn from "@/components/core/back-btn";
import StatusBar from "@/components/core/status-bar";
import Menu from "@/components/settings/menu-main";
import api from "@/lib/api";
import { Palette, UserProfile } from "@/lib/types";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useCurrentUser, useCurrentUserAccount } from "@/lib/queries/current-user-profile";

export default function IndexSettings() {
    const { data, isLoading } = useCurrentUser();
    const { data: accountData, isLoading: isAccountLoading } = useCurrentUserAccount();

    return (
        <View style={styles.container}>
            <StatusBar />
            <BackBtn />
            {isLoading || isAccountLoading ? (
                <View style={styles.overlay}>
                    <ActivityIndicator size="large" color="#8065ef" />
                </View>
            ) : null}
            {data && accountData && (
                <Menu data={data} accountData={accountData} />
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
