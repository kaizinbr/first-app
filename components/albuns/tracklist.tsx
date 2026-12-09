import {
    Text,
    Image,
    View,
    StyleSheet,
    ScrollView,
    Platform,
    Pressable,
    StatusBar as RNStatusBar,
    Dimensions,
} from "react-native";
import TextDefault from "@/components/core/text-core";
import { Track } from "@/lib/types";
import TrackItem from "@/components/albuns/track-item";
import { useRouter } from "expo-router";

import { VinylRecordIcon } from "@solar-icons/react-native/bold/vinyl-record";

export default function Tracklist({ albumTracks }: { albumTracks: Track[] }) {
    const router = useRouter();

    const discCount = albumTracks.reduce((acc, track) => {
        if (!acc.includes(track.disc_number)) {
            acc.push(track.disc_number);
        }
        return acc;
    }, [] as number[]).length;

    // console.log("Disc count:", discCount);

    const discTracksMap = albumTracks.reduce(
        (acc, track) => {
            if (!acc[track.disc_number]) {
                acc[track.disc_number] = [];
            }
            acc[track.disc_number].push(track);
            return acc;
        },
        {} as Record<number, Track[]>,
    );
    // console.log("Disc tracks map:", discTracksMap);

    return (
        <View style={[styles.container]}>
            {Object.entries(discTracksMap).map(([discNumber, tracks]) => (
                <View key={discNumber} style={{ marginBottom: 16 }}>
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 4,
                            marginBottom: 8,
                        }}
                    >
                        {discCount > 1 && (
                            <>
                                <VinylRecordIcon color="#777" size={16} />

                                <TextDefault style={styles.listHeaderText}>
                                    Disco {discNumber}
                                </TextDefault>
                            </>
                        )}
                    </View>
                    <View style={styles.trackRow}>
                    <View style={styles.numberColumn}>
                        <TextDefault style={styles.listHeaderText}>
                            #
                        </TextDefault>
                    </View>

                    <View style={styles.infoColumn}>
                        <TextDefault
                            style={styles.listHeaderText}
                            numberOfLines={1}
                        >
                            Título
                        </TextDefault>
                    </View>

                    <View style={styles.actionColumn}>
                        <TextDefault style={styles.listHeaderText}>
                            Tempo
                        </TextDefault>
                    </View>
                </View>
                    {tracks.map((track) => (
                        <TrackItem
                            key={track.id}
                            track={track}
                            onPress={() => {
                                router.push({
                                    pathname: `/(app)/(tabs)/(ahome)/track/[id]`,
                                    params: { id: track.id },
                                });
                            }}
                        />
                    ))}
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 16,
        backgroundColor: "transparent",
        marginVertical: 16,
        zIndex: 10,
    },
    albumArt: {
        width: 200,
        height: 200,
        borderRadius: 12,
        marginTop: 100,
        marginBottom: 32,
        alignSelf: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
    albumType: { color: "#c4c4c4", fontSize: 12, fontWeight: "500" },
    albumTitle: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "900",
        marginTop: 4,
    },
    albumArtist: {
        color: "#ccc",
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 4,
    },
    trackRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12, // Espaçamento entre as linhas
        width: "100%",
        borderBottomWidth: 0.5,
        borderBottomColor: "rgba(255,255,255,0.05)",
    },
    numberColumn: {
        width: 32, // Largura fixa para manter todos os números alinhados
        alignItems: "flex-start",
    },
    listHeaderText: {
        color: "#777", // Cinza como no Spotify
        fontSize: 12,
        fontWeight: "bold",
    },
    infoColumn: {
        flex: 1, // Empurra a duração lá pro final da tela
        justifyContent: "center",
        paddingRight: 16,
    },
    titleLine: {
        flexDirection: "row",
        alignItems: "center",
    },
    trackTitle: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "600",
        alignItems: "center",
    },
    trackArtist: {
        color: "#aaa",
        fontSize: 12,
        marginTop: 2,
    },
    actionColumn: {
        flexDirection: "row",
        alignItems: "center",
    },
    trackDuration: {
        color: "#777",
        fontSize: 14,
    },
});
