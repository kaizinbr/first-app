import UserSessions from "@/components/settings/sessions/sessions";
import api from "@/lib/api";
import { Palette, UserProfile } from "@/lib/types";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View, ScrollView } from "react-native";

import { useCurrentUser, useCurrentUserAccount, useCurrentUserExtra } from "@/lib/queries/current-user-profile";
import StatusBar from "@/components/core/status-bar";


export default function Sessions() {

    const { data, isLoading } = useCurrentUser();
    const { data: accountData, isLoading: isAccountLoading } = useCurrentUserAccount();
    const { data: extraData, isLoading: isExtraLoading } = useCurrentUserExtra();

    return (
        <View style={styles.container}>
            
            {isLoading || isAccountLoading || isExtraLoading ? (
                <View style={styles.overlay}>
                    <ActivityIndicator size="large" color="#8065ef" />
                </View>
            ) : null}
            {data && extraData && accountData && (
                <UserSessions
                    data={data}
                    userData={extraData}
                    accountData={accountData}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
