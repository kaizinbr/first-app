import { View } from "react-native";

export default function SearchListSeparator() {
    return (
        <View
            style={{
                height: 0.5,
                width: "100%",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <View
                style={{
                    height: 0.5,
                    backgroundColor: "#3d3d3d",
                    width: "95%",
                }}
            />
        </View>
    );
}