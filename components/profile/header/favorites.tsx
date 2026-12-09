import { View, StyleSheet, useWindowDimensions } from "react-native";
import TextDefault from "@/components/core/text-core";
import { UserProfile } from "@/lib/types";
import { Image } from "expo-image";
import { SimpleGrid } from "react-native-super-grid";

export default function FavoriteAlbums({ data }: { data: UserProfile }) {
    const GAP = 8;
    const COLUMNS = 5;

    const { width } = useWindowDimensions();
    const itemSize = (width - 48 - GAP * (COLUMNS + 1)) / COLUMNS;
    return (
        <View style={styles.scene}>
            {data.albuns.length > 0 && (
                <View style={[styles.sec]}>
                    <TextDefault style={[styles.title]}>
                        Álbuns Favoritos
                    </TextDefault>
                    <SimpleGrid
                        itemDimension={itemSize}
                        data={data.albuns.slice(0, 5)}
                        renderItem={({ item }) => (
                            <View
                                style={{
                                    width: "100%",
                                    aspectRatio: 1,
                                    flex: 1,
                                    borderRadius: 8,
                                }}
                            >
                                <Image
                                    source={{ uri: item.src }}
                                    style={{
                                        width: "100%",
                                        aspectRatio: 1,
                                        flex: 1,
                                        borderRadius: 8,
                                    }}
                                />
                            </View>
                        )}
                        style={{ padding: 0 }}
                        listKey="albuns"
                    />
                </View>
                // <View
                //         style={{ flexDirection: "row", paddingHorizontal: 8 }}
                //     >
                //         {data.albuns.map((album, index) => (
                //             <View
                //                 key={album.src}
                //                 style={{
                //                     width: itemSize,
                //                     aspectRatio: 1,
                //                     borderRadius: 8,
                //                     left: -(itemSize * 0.6 * index),
                //                     zIndex: data.albuns.length - index,
                //                     elevation: data.albuns.length - index,
                //                     boxShadow: "4px 2px 10px rgba(0, 0, 0, 0.5)",
                //                 }}
                //             >
                //                 <Image
                //                     source={{ uri: album.src }}
                //                     style={{
                //                         width: "100%",
                //                         aspectRatio: 1,
                //                         borderRadius: 8,
                //                     }}
                //                 />
                //             </View>
                //         ))}
                //     </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    scene: {
        flex: 1,
        gap: 16,
        width: "100%",
    },
    title: {
        color: "#989898",
        fontSize: 12,
        fontWeight: "bold",
        marginBottom: -10,
        marginLeft: 10,
    },
    sec: {
        // backgroundColor: "#212223",
        // padding: 16,
        gap: 8,
        paddingHorizontal: 8,
    },
});
