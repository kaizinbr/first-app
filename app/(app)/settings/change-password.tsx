import ChangePasswordComp from "@/components/settings/change-password";
import api from "@/lib/api";
import { Palette, UserProfile } from "@/lib/types";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    View,
} from "react-native";
import {
    useCurrentUser,
    useCurrentUserAccount,
    useCurrentUserExtra,
} from "@/lib/queries/current-user-profile";

export default function ChangePassword() {
    const { data, isLoading } = useCurrentUser();
    const { data: accountData, isLoading: isAccountLoading } =
        useCurrentUserAccount();
    const { data: extraData, isLoading: isExtraLoading } =
        useCurrentUserExtra();

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View style={styles.container}>
                {isLoading || isAccountLoading || isExtraLoading ? (
                    <View style={styles.overlay}>
                        <ActivityIndicator size="large" color="#8065ef" />
                    </View>
                ) : null}
                {data && extraData && accountData && (
                    <ChangePasswordComp
                        data={data}
                        userData={extraData}
                        accountData={accountData}
                    />
                )}
            </View>
        </KeyboardAvoidingView>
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
