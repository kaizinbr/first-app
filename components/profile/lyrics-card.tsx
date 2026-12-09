import { View, Text, StyleSheet, Pressable } from "react-native";
import { Image } from "react-native";
import { SquircleView } from "expo-squircle-view";
import { LinearGradient } from "expo-linear-gradient";
import { darkenColor } from "@/lib/util/workWithColors";
import Ionicons from "@expo/vector-icons/Ionicons";
import TextDefault from "@/components/core/text-core";

interface SavedLyrics {
    trackId: string;
    trackName: string;
    artistNames: string;
    albumArt: string;
    lines: { startTimeMs: string; words: string }[];
    selectedIndexes: number[];
    color: string;
}

export default function LyricsCard({
    saved,
    setLyrics,
}: {
    saved: SavedLyrics;
    setLyrics?: React.Dispatch<React.SetStateAction<any>>;
}) {
    const selectedLines = saved.selectedIndexes.map(
        (i) => saved.lines[i].words,
    );

    return (
        <SquircleView
            cornerSmoothing={100}
            preserveSmoothing={true}
            style={[styles.card]}
        >
            <LinearGradient
                colors={[darkenColor(saved.color, 0.6, true), saved.color]}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.gradient}
            >
                {setLyrics && (
                    <Pressable
                        style={styles.closeBtn}
                        onPress={() => setLyrics(null)}
                    >
                        <Ionicons name="close-sharp" size={24} color="#eee" />
                    </Pressable>
                )}
                <View style={styles.header}>
                    <Image
                        source={{ uri: saved.albumArt }}
                        style={styles.albumArt}
                    />
                    <View style={{ flex: 1 }}>
                        <TextDefault style={styles.trackName} numberOfLines={1}>
                            {saved.trackName}
                        </TextDefault>
                        <TextDefault style={styles.artistName} numberOfLines={1}>
                            {saved.artistNames}
                        </TextDefault>
                    </View>
                </View>

                <View style={styles.linesWrapper}>
                    {selectedLines.map((words, index) => (
                        <View key={index}>
                            <TextDefault style={styles.pillText}>{words}</TextDefault>
                        </View>
                    ))}
                </View>
            </LinearGradient>
        </SquircleView>
    );
}

const styles = StyleSheet.create({
    card: {
        // backgroundColor: "#1e1e1e",
        borderRadius: 18,
        overflow: "hidden"
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    albumArt: {
        width: 36,
        height: 36,
        borderRadius: 6,
    },
    trackName: {
        color: "#eee",
        fontSize: 13,
        fontFamily: "Walsheim",
        fontWeight: "700",
    },
    artistName: {
        color: "#d5d6d7",
        fontSize: 12,
        fontFamily: "Walsheim",
    },
    linesWrapper: {
        gap: 6,
    },
    pillText: {
        color: "#eee",
        fontSize: 16,
        fontFamily: "Walsheim",
        fontWeight: "700",
        lineHeight: 20,
    },
    closeBtn: {
        position: "absolute",
        top: 8,
        right: 8,
        zIndex: 10,
        padding: 4,
    },
    gradient: {
        padding: 16,
        gap: 12,
    },
});
