import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { MinimalisticMagnifierIcon } from "@solar-icons/react-native/linear/minimalistic-magnifier";
import { CloseIcon } from "@solar-icons/react-native/bold/close";
import api from "@/lib/api";
import { SearchResponse } from "@/lib/types";

export default function SearchInput({
    setResults,
    setLoading,
    setHasQuery,
    initialAlbum,
    initialArtist,
}: {
    setResults: (results: SearchResponse | null) => void;
    setLoading: (loading: boolean) => void;
    setHasQuery: (hasQuery: boolean) => void;
    initialAlbum?: string;
    initialArtist?: string;
}) {
    const insets = useSafeAreaInsets();

    const [searchQuery, setSearchQuery] = useState(
        `${initialAlbum || ""} ${initialArtist || ""}`.trim(),
    );
    const [debounced, setDebounced] = useState("");

    useEffect(() => {
        setSearchQuery(`${initialAlbum || ""} ${initialArtist || ""}`.trim());
    }, [initialAlbum, initialArtist]);

    useEffect(() => {
        setHasQuery(searchQuery.trim().length > 0);
    }, [searchQuery]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounced(searchQuery.trim());
        }, 500);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    useEffect(() => {
        if (debounced.length === 0) {
            setResults(null);
            setLoading(false);
            return;
        }

        let cancelled = false;

        setLoading(true);
        api.get("/search", { params: { q: debounced } })
            .then((response) => {
                if (!cancelled) setResults(response.data);
            })
            .catch((error) => {
                console.error("Erro na pesquisa:", error);
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [debounced]);

    return (
        <View style={[styles.main, { paddingTop: insets.top }]}>
            <View style={styles.searchWrapper}>
                <MinimalisticMagnifierIcon
                    color="#9c9c9c"
                    size={20}
                    style={{ marginRight: 8 }}
                />
                <TextInput
                    placeholder="Pesquisar..."
                    value={searchQuery}
                    style={styles.searchInput}
                    onChangeText={setSearchQuery}
                    placeholderTextColor="#9c9c9c"
                />
                {searchQuery.length > 0 && (
                    <Pressable
                        onPress={() => {
                            setSearchQuery("");
                            setDebounced("");
                        }}
                        hitSlop={8}
                        style={{ marginLeft: 8, cursor: "pointer" }}
                    >
                        <CloseIcon color="#9c9c9c" size={18} />
                    </Pressable>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    main: {
        paddingHorizontal: 16,
        paddingBottom: 4,
        alignItems: "center",
        justifyContent: "flex-start",
        width: "100%",
        backgroundColor: "#161718",
    },
    searchWrapper: {
        width: "100%",
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: "#262626",
        backgroundColor: "#212223",
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
    },
    searchInput: {
        flex: 1,
        padding: 0,
        paddingVertical: 12,
        color: "#eeeeee",
    },
});