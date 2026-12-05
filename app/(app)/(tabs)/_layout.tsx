import api from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Redirect, Tabs } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { AvatarNoPress } from "@/components/core/avatar";
import NotsBtn from "@/components/core/nots-btn";

import { LinearGradient } from "expo-linear-gradient";

import { HomeSmileAngleIcon } from "@solar-icons/react-native/bold/home-smile-angle";
import { HomeSmileAngleIcon as HomeSmileAngleOutline } from "@solar-icons/react-native/linear/home-smile-angle";
import { LibraryIcon } from "@solar-icons/react-native/bold/library";
import { LibraryIcon as LibraryOutline } from "@solar-icons/react-native/linear/library";
import { MinimalisticMagnifierIcon } from "@solar-icons/react-native/bold/minimalistic-magnifier";
import { MinimalisticMagnifierIcon as MinimalisticMagnifierOutline } from "@solar-icons/react-native/linear/minimalistic-magnifier";
import { UserIcon } from "@solar-icons/react-native/bold/user";

import { OfflineBadge } from "@/components/core/offiline-badge";

import NotificationObserver from "@/lib/util/notification-observer";
import { useRouter } from "expo-router";
import { useCurrentUser } from "@/lib/queries/current-user-profile";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PlatformPressable } from "expo-router/build/react-navigation/index.js";

import { TabOverlayProvider } from "@/components/core/tab-overlay";

// import { Tabs, TabList, TabTrigger, TabSlot } from "expo-router/ui";
import { Text } from "react-native";

export default function TabsDynamicLayout() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const { data: session, isPending } = authClient.useSession();
    const isLoggedIn = !!session;

    const { data: profile, isLoading } = useCurrentUser();

    // if (isPending || isLoading) {
    //     return (
    //         <View
    //             style={{
    //                 flex: 1,
    //                 backgroundColor: "#161718",
    //                 justifyContent: "center",
    //                 alignItems: "center",
    //             }}
    //         >
    //             <ActivityIndicator size="large" color="#8065ef" />
    //         </View>
    //     );
    // }

    if (!session) {
        return <Redirect href="/(auth)/sign-in" />;
    }

    if (profile?.public === false) {
        return <Redirect href="/(app)/onboarding" />;
    }

    return (
        <>
            <NotificationObserver />
            <TabOverlayProvider>
                <Tabs
                    screenOptions={{
                        headerShown: false,
                        tabBarShowLabel: false,
                        tabBarStyle: styles.tabBar,
                        tabBarIconStyle: styles.tabBarIcon,
                        tabBarActiveTintColor: "#8065ef",
                        tabBarInactiveTintColor: "#DDDEDF",
                        tabBarButton: (props) => (
                            <PlatformPressable
                                {...props}
                                pressOpacity={1}
                                android_ripple={{ color: "transparent" }}
                            />
                        ),
                        tabBarBackground: () => (
                            <LinearGradient
                                colors={["#161718", "transparent"]}
                                locations={[0.2, 0.9]}
                                start={{ x: 0, y: 1 }}
                                end={{ x: 0, y: 0 }}
                                style={{
                                    position: "absolute",
                                    left: 0,
                                    right: 0,
                                    bottom: -24,
                                    top: -64,
                                    // height: "144%",
                                    zIndex: -1,
                                    touchAction: "none",
                                }}
                            />
                        ),
                    }}
                >
                    <Tabs.Screen
                        name="(ahome)"
                        options={{
                            headerShown: false,
                            tabBarLabel: () => null,
                            tabBarIcon: ({ color, focused }) =>
                                focused ? (
                                    <HomeSmileAngleIcon
                                        size={26}
                                        color={color as string}
                                        strokeWidth={2}
                                    />
                                ) : (
                                    <HomeSmileAngleOutline
                                        size={24}
                                        color={color as string}
                                        strokeWidth={2}
                                        opacity={1}
                                    />
                                ),
                        }}
                    />
                    <Tabs.Screen
                        name="(search)"
                        options={{
                            headerShown: false,
                            tabBarLabel: () => null,
                            tabBarIcon: ({ color, focused }) =>
                                focused ? (
                                    <MinimalisticMagnifierIcon
                                        size={26}
                                        color={color as string}
                                        strokeWidth={2}
                                    />
                                ) : (
                                    <MinimalisticMagnifierOutline
                                        size={24}
                                        color={color as string}
                                        strokeWidth={2}
                                    />
                                ),
                        }}
                    />
                    <Tabs.Screen
                        name="(drafts)"
                        options={{
                            headerShown: false,
                            tabBarLabel: () => null,
                            tabBarIcon: ({ color, focused }) =>
                                focused ? (
                                    <LibraryIcon
                                        size={26}
                                        color={color as string}
                                        strokeWidth={2}
                                    />
                                ) : (
                                    <LibraryOutline
                                        size={24}
                                        color={color as string}
                                        strokeWidth={2}
                                    />
                                ),
                        }}
                    />
                    <Tabs.Screen
                        name="(profile)"
                        options={{
                            headerShown: false,
                            tabBarLabel: () => null,
                            tabBarIcon: ({ color, focused }) =>
                                profile ? (
                                    <AvatarNoPress
                                        data={profile}
                                        size={24}
                                        // focused={focused}
                                    />
                                ) : (
                                    <UserIcon
                                        size={24}
                                        color={color as string}
                                    />
                                ),
                        }}
                    />
                </Tabs>
            </TabOverlayProvider>
            <View style={[styles.offlineContainer, { top: insets.top }]}>
                <OfflineBadge />
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        // height: 56,
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "transparent",
        borderTopWidth: 0,
        elevation: 0,
        paddingVertical: 16,
        // minHeight: 64,
        zIndex: 100,
    },
    tabBarIcon: {
        // height: 50,
        // width: 24,
        height: "100%",
        backgroundColor: "transparent",
        flex: 1,
        zIndex: 100,
    },
    offlineContainer: {
        position: "absolute",
        left: 0,
        right: 0,
        zIndex: 1000,
    },
});
