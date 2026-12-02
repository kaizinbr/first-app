import { View } from "react-native";
import { useState, useCallback } from "react";
import { Tabs, TabBarProps } from "react-native-collapsible-tab-view";
import { useLocalSearchParams } from "expo-router";
import SearchInput from "@/components/search/search-input";
import SearchTabBar from "@/components/search/search-tab-bar";
import SearchExplore from "@/components/search/search-explore";
import SearchListEmpty from "@/components/search/search-list-empty";
import SearchListSeparator from "@/components/search/search-list-separator";
import {
    ResultAlbumBtn,
    ResultArtistBtn,
    ResultTrackBtn,
    ResultUserBtn,
} from "@/components/search/result-btns";
import FeedCard from "@/components/home/feed-card";
import { SearchResponse } from "@/lib/types";

export default function Index() {
    const [results, setResults] = useState<SearchResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [hasQuery, setHasQuery] = useState(false);

    const { album, artist } = useLocalSearchParams<{
        album?: string;
        artist?: string;
    }>();

    const renderTabBar = useCallback(
        (props: TabBarProps<string>) => <SearchTabBar {...props} />,
        [],
    );

    return (
        <View style={{ flex: 1, backgroundColor: "#161718" }}>
            <SearchInput
                setResults={setResults}
                setLoading={setLoading}
                setHasQuery={setHasQuery}
                initialAlbum={album}
                initialArtist={artist}
            />

            {hasQuery ? (
                <Tabs.Container
                    renderTabBar={renderTabBar}
                    headerContainerStyle={{
                        shadowOpacity: 0,
                        elevation: 0,
                        backgroundColor: "transparent",
                    }}
                >
                    <Tabs.Tab name="albums" label="Álbuns">
                        <Tabs.FlatList
                            data={results?.albums?.items ?? []}
                            keyExtractor={(item: any) => item.id}
                            renderItem={({ item }) => (
                                <ResultAlbumBtn data={item} />
                            )}
                            ListEmptyComponent={
                                <SearchListEmpty loading={loading} />
                            }

                            ListFooterComponent={
                                <View style={{ height: 80 }} />
                            }
                            showsVerticalScrollIndicator={false}
                        />
                    </Tabs.Tab>
                    <Tabs.Tab name="tracks" label="Músicas">
                        <Tabs.FlatList
                            data={results?.tracks?.items ?? []}
                            keyExtractor={(item: any) => item.id}
                            renderItem={({ item }) => (
                                <ResultTrackBtn data={item} />
                            )}
                            ListEmptyComponent={
                                <SearchListEmpty loading={loading} />
                            }

                            ListFooterComponent={
                                <View style={{ height: 80 }} />
                            }
                            showsVerticalScrollIndicator={false}
                        />
                    </Tabs.Tab>
                    <Tabs.Tab name="artists" label="Artistas">
                        <Tabs.FlatList
                            data={results?.artists?.items ?? []}
                            keyExtractor={(item: any) => item.id}
                            renderItem={({ item }) => (
                                <ResultArtistBtn data={item} />
                            )}
                            ListEmptyComponent={
                                <SearchListEmpty loading={loading} />
                            }

                            ListFooterComponent={
                                <View style={{ height: 80 }} />
                            }
                            showsVerticalScrollIndicator={false}
                        />
                    </Tabs.Tab>
                    <Tabs.Tab name="users" label="Pessoas">
                        <Tabs.FlatList
                            data={results?.users ?? []}
                            keyExtractor={(item: any) => item.id}
                            renderItem={({ item }) => (
                                <ResultUserBtn data={item} />
                            )}
                            ListEmptyComponent={
                                <SearchListEmpty loading={loading} />
                            }

                            ListFooterComponent={
                                <View style={{ height: 80 }} />
                            }
                            showsVerticalScrollIndicator={false}
                        />
                    </Tabs.Tab>
                    <Tabs.Tab name="reviews" label="Reviews">
                        <Tabs.FlatList
                            data={results?.reviews ?? []}
                            keyExtractor={(item: any) => item.id}
                            renderItem={({ item }) => (
                                <FeedCard
                                    review={item}
                                    onRefresh={() => {}}
                                    refreshing={loading}
                                    type="list"
                                />
                            )}
                            ListEmptyComponent={
                                <SearchListEmpty loading={loading} />
                            }
                            ItemSeparatorComponent={SearchListSeparator}
                            ListFooterComponent={
                                <View style={{ height: 80 }} />
                            }
                            showsVerticalScrollIndicator={false}
                        />
                    </Tabs.Tab>
                </Tabs.Container>
            ) : (
                <SearchExplore />
            )}
        </View>
    );
}
