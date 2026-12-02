import * as React from "react";
import {
    View,
    StyleSheet,
    RefreshControl,
    ScrollView,
    Platform,
} from "react-native";
import { Tabs } from "react-native-collapsible-tab-view";
import { UserProfile, Palette } from "@/lib/types";

import PostsRoute from "@/components/profile/posts";
import Header from "@/components/profile/header";
import AboutRoute from "@/components/profile/about";
import FollowingRoute from "@/components/profile/following";
import FollowersRoute from "@/components/profile/followers";
import WishlistRoute from "@/components/profile/wishlist";
import FixedTopBar from "@/components/profile/fixed-top-bar";
import ProfileTabBar from "@/components/profile/profile-tab-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ColorThiefColorData } from "expo-color-thief-native";

import { useCurrentUser } from "@/lib/queries/current-user-profile";
import {
    useUser,
    useUserWishlist,
    useUserFollowers,
    useUserFollowings,
} from "@/lib/queries/user";
import { useLastfm } from "@/lib/queries/lastfm";
import {
    useLastfmGenres,
    useLastfmSummary,
    useLastfmTop,
} from "@/lib/queries/lastfm-stats";

import usePalette from "@/lib/util/usePalette";
import LastFmRoute from "@/components/profile/lastfm/lastfm-page";

export default function ProfileTabs({
    data,
    itsUser = false,
}: {
    data: UserProfile;
    itsUser?: boolean;
}) {
    const insets = useSafeAreaInsets();

    const FIXED_BAR_HEIGHT = insets.top + 50;

    const { refetch } = useUser(data.id);
    const { refetch: refetchCurrentUser } = useCurrentUser();
    const { refetch: refetchFollowers } = useUserFollowers(data.id);
    const { refetch: refetchFollowings } = useUserFollowings(data.id);
    const { refetch: refetchWishlist } = useUserWishlist(data.id);
    const { refetch: refetchLastfm } = useLastfm(data.id);
    const { refetch: refetchLastfmTopArtists } = useLastfmTop(
        data.id,
        "artists",
        { period: "1month" },
    );
    const { refetch: refetchLastfmTopAlbums } = useLastfmTop(
        data.id,
        "albums",
        { period: "1month" },
    );
    const { refetch: refetchLastfmTopTracks } = useLastfmTop(
        data.id,
        "tracks",
        { period: "1month" },
    );
    const { refetch: refetchLastfmGenres } = useLastfmGenres(data.id, {
        period: "1month",
    });
    const { refetch: refetchLastfmSummary } = useLastfmSummary(data.id, {
        period: "1month",
    });

    const { data: palette } = usePalette(data?.avatar_url, {
        quality: 10,
    });

    const [refreshing, setRefreshing] = React.useState(false);

    const onRefresh = React.useCallback(async () => {
        setRefreshing(true);
        await refetch();
        await refetchCurrentUser();
        await refetchFollowers();
        await refetchFollowings();
        await refetchWishlist();
        await refetchLastfm();
        await refetchLastfmTopArtists();
        await refetchLastfmTopAlbums();
        await refetchLastfmTopTracks();
        await refetchLastfmGenres();
        await refetchLastfmSummary();
        setRefreshing(false);
    }, [refetch, refetchWishlist]);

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
    }, [data.name, FIXED_BAR_HEIGHT, refreshing, onRefresh]);

    const renderTabBar = React.useCallback(
        (props: any) => (
            <ProfileTabBar
                {...props}
                collapsedOffset={FIXED_BAR_HEIGHT}
                palette={palette}
            />
        ),
        [FIXED_BAR_HEIGHT],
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
        // flex: 1,
    },
});
