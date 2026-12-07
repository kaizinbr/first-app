import * as React from "react";
import { Platform, RefreshControl, ScrollView, StyleSheet } from "react-native";
import { Tabs } from "react-native-collapsible-tab-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AboutRoute from "@/components/profile/about";
import FixedTopBar from "@/components/profile/fixed-top-bar";
import FollowersRoute from "@/components/profile/followers";
import FollowingRoute from "@/components/profile/following";
import Header from "@/components/profile/header/header";
import LastFmRoute from "@/components/profile/lastfm/lastfm-page";
import PostsRoute from "@/components/profile/posts";
import ProfileTabBar from "@/components/profile/profile-tab-bar";
import WishlistRoute from "@/components/profile/wishlist";
import { UserProfile } from "@/lib/types";

import useProfileRefresh from "@/lib/util/use-profile-refresh";
import usePalette from "@/lib/util/usePalette";

export default function ProfileTabs({
    data,
    itsUser = false,
}: {
    data: UserProfile;
    itsUser?: boolean;
}) {
    const insets = useSafeAreaInsets();

    const FIXED_BAR_HEIGHT = insets.top + 50;

    const { refreshing, onRefresh } = useProfileRefresh(data.id);

    const { data: palette } = usePalette(data.avatar_url, {
        quality: 10,
    });

    const renderHeader = React.useCallback(() => {
        return (
            <ScrollView
                style={[
                    styles.headerWrapper,
                    { backgroundColor: "transparent" },
                ]}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                            onRefresh();
                        }}
                        progressViewOffset={
                            Platform.OS === "android" ? 24 + insets.top : 0
                        }
                        progressBackgroundColor="#282828"
                        colors={["#8065ef", "#8065ef"]}
                        style={{
                            borderWidth: 0.5,
                            borderColor: "#56595D",
                        }}
                    />
                }
            >
                <Header data={data} palette={palette} itsUser={itsUser} />
                <FixedTopBar
                    title={data.name || "Perfil"}
                    height={FIXED_BAR_HEIGHT}
                    palette={palette}
                    itsUser={itsUser}
                    username={data.username}
                />
            </ScrollView>
        );
    }, [
        data,
        palette,
        itsUser,
        FIXED_BAR_HEIGHT,
        refreshing,
        onRefresh,
        insets.top,
    ]);

    const renderTabBar = React.useCallback(
        (props: any) => (
            <ProfileTabBar
                {...props}
                collapsedOffset={FIXED_BAR_HEIGHT}
                palette={palette}
            />
        ),
        [FIXED_BAR_HEIGHT, palette],
    );

    return (
        <Tabs.Container
            renderHeader={renderHeader}
            renderTabBar={renderTabBar}
            headerContainerStyle={{
                shadowOpacity: 0,
                elevation: 0,
                backgroundColor: "transparent",
            }}
            minHeaderHeight={FIXED_BAR_HEIGHT}
        >
            <Tabs.Tab name="about" label="Sobre">
                <AboutRoute data={data} />
            </Tabs.Tab>
            <Tabs.Tab name="reviews" label="Reviews">
                <PostsRoute data={data} />
            </Tabs.Tab>
            {data.lastfm_username ? (
                <Tabs.Tab name="lastfm" label="Last.fm">
                    <LastFmRoute data={data} />
                </Tabs.Tab>
            ) : null}
            <Tabs.Tab name="list" label="Quero avaliar">
                <WishlistRoute data={data} />
            </Tabs.Tab>
            <Tabs.Tab name="following" label="Seguindo">
                <FollowingRoute data={data} />
            </Tabs.Tab>
            <Tabs.Tab name="followers" label="Seguidores">
                <FollowersRoute data={data} />
            </Tabs.Tab>
        </Tabs.Container>
    );
}

const styles = StyleSheet.create({
    headerWrapper: {
        width: "100%",
    },
});
