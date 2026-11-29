import { ActivityIndicator, View } from "react-native";
import TextDefault from "@/components/core/text-core";

export default function SearchListEmpty({ loading }: { loading: boolean }) {
    if (loading) {
        return <ActivityIndicator color="#8065ef" style={{ padding: 20 }} />;
    }

    return (
        <View style={{ padding: 20 }}>
            <TextDefault style={{ color: "#aaa" }}>
                Nenhum resultado encontrado.
            </TextDefault>
        </View>
    );
}