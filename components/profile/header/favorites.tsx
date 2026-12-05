import {
    View,
    StyleSheet,
    useWindowDimensions,
} from "react-native";
import TextDefault from "@/components/core/text-core";
import { UserProfile } from "@/lib/types";
import { Image } from "expo-image";
import { SimpleGrid } from "react-native-super-grid";

export default function FavoriteAlbums({ data }: { data: UserProfile }) {
    const GAP = 8;
    const COLUMNS = 4;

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
                        data={data.albuns.slice(0, 4)}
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
        marginLeft: 10
    },
    sec: {
        // backgroundColor: "#212223",
        // padding: 16,
        gap: 8,
        paddingHorizontal: 8,
    },
});
