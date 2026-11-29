import { View } from "react-native";
import TextDefault from "@/components/core/text-core";

export default function SearchExplore() {
    return (
        <View style={{ flex: 1, padding: 16 }}>
            <TextDefault style={{ color: "#aaa" }}>
                Pesquise por álbuns, músicas, artistas e pessoas.
            </TextDefault>
        </View>
    );
}