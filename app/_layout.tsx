import { Stack } from "expo-router";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { authClient } from "@/lib/auth-client";
import { useEffect } from "react";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "expo-router/react-navigation";
import { useColorScheme, View, StyleSheet } from "react-native";
import * as WebBrowser from "expo-web-browser";
import { registerForPushNotifications } from "@/lib/util/registerForPushNotifications";
import { AnimatedSplashOverlay } from "@/components/animated-icon";
import QueryProvider from "@/components/core/query-provider";

WebBrowser.maybeCompleteAuthSession();

import { AuthProvider } from "@/components/core/auth-provider";

export default function Layout() {
    const { data: session } = authClient.useSession();
    // console.log("Session data in layout:", session);
    const isLoggedIn = !!session;
    // console.log("Is user logged in?", isLoggedIn);
    const colorScheme = useColorScheme();

    // // Registrar para notificações push quando o usuário fizer login
    // useEffect(() => {
    //     if (isLoggedIn) {
    //         registerForPushNotifications()
    //             .then((token) => {
    //                 console.log("Push notification token registered:", token);
    //             })
    //             .catch((error) => {
    //                 console.error(
    //                     "Error registering for push notifications:",
    //                     error,
    //                 );
    //             });
    //     }
    // }, [isLoggedIn]);

    const MyTheme = {
        ...(colorScheme === "dark" ? DarkTheme : DefaultTheme),
        colors: {
            ...(colorScheme === "dark"
                ? DarkTheme.colors
                : DefaultTheme.colors),
            background: "#161718", // Cor de fundo global
            text: "#eeeeee", // Cor de texto global
            card: "#1e1e1e", // Fundo de componentes como header/tabs
        },
    };

    return (
        <ThemeProvider value={MyTheme}>
            <SafeAreaProvider>
                <QueryProvider>
                    <AuthProvider>
                        <KeyboardProvider>
                            <GestureHandlerRootView style={{ flex: 1 }}>
                                <BottomSheetModalProvider>
                                    <SafeAreaView
                                        edges={["left", "right"]}
                                        style={{
                                            flex: 1,
                                            backgroundColor:
                                                MyTheme.colors.background,
                                        }}
                                    >
                                        <StatusBar style="auto" />
                                        
                                        <AnimatedSplashOverlay />
                                        <Stack
                                            screenOptions={{ headerShown: false }}
                                        >
                                            <Stack.Screen name="(auth)" />
                                            <Stack.Screen name="(app)/(tabs)" />
                                        </Stack>
                                    </SafeAreaView>
                                </BottomSheetModalProvider>
                            </GestureHandlerRootView>
                        </KeyboardProvider>
                    </AuthProvider>
                </QueryProvider>
            </SafeAreaProvider>
        </ThemeProvider>
    );
}

const styles = StyleSheet.create({
    headerWrapper: {
        width: "100%",
        height: "100%",
    },
    header: {
        width: "100%",
        height: "100%",
        position: "absolute",
        top: 0,
        zIndex: -10,
        backgroundColor: "transparent",
        marginTop: -100,
    },
    colorOne: {
        width: 150,
        height: 150,
        borderRadius: 9999,
        position: "absolute",
        top: -50,
        left: -50,
        backgroundColor: "#1f64d4",
        filter: "blur(100px)",
    },
});
