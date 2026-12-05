import TextDefault from "@/components/core/text-core";
import { Palette, UserProfile } from "@/lib/types";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Modal, View, Dimensions } from "react-native";
import { SquircleView } from "expo-squircle-view";

export default function ProfileImage({ data }: { data: UserProfile }) {
    const [showModal, setShowModal] = useState(false);
    const width = Dimensions.get("window").width;
    const imageSize = width * 0.25; // 25% da largura da tela

    return (
        <>
            <View style={styles.wrapper}>
                <Pressable onPress={() => setShowModal(true)}>
                    <SquircleView
                        style={{
                            width: imageSize,
                            height: imageSize,
                            overflow: "hidden",
                            borderRadius: imageSize * 0.38,
                            backgroundColor: "#bbb",
                        }}
                        cornerSmoothing={100}
                        preserveSmoothing={true}

                    >
                        <Image
                            source={{ uri: data.avatar_url }}
                            style={[styles.avatar]}
                        />
                    </SquircleView>
                </Pressable>
                {data.pronouns && (
                    <View
                        style={[
                            styles.pronouns,
                            // { backgroundColor: dominantColor },
                        ]}
                    >
                        <TextDefault style={styles.pronounstext}>
                            {data.pronouns}
                        </TextDefault>
                    </View>
                )}
            </View>

            <Modal
                visible={showModal}
                animationType="fade"
                transparent={true}
                onRequestClose={() => setShowModal(false)}
            >
                <Pressable
                    style={styles.modalBackground}
                    onPress={() => setShowModal(false)}
                >
                    <Image
                        source={{ uri: data.avatar_url }}
                        style={styles.modalImage}
                    />
                </Pressable>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        alignItems: "center",
        justifyContent: "flex-start",
        position: "relative",
        flexDirection: "column",
        marginBottom: 28,
        // backgroundColor: "pink",
    },
    pronouns: {
        color: "#929292",
        fontSize: 12,
        position: "absolute",
        bottom: "-10%",
        zIndex: 10,
        backgroundColor: "#8065ef",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    pronounstext: {
        color: "#eee",
        fontSize: 12,
        fontWeight: "bold",
    },
    avatar: {
        // backgroundColor: "#bbb",
        height: "100%",
        width: "100%",
        aspectRatio: 1,
    },
    modalBackground: {
        flex: 1,
        backgroundColor: "rgba(22,23,24,0.7)",
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
    },
    modalImage: {
        width: "100%",
        height: "auto",
        aspectRatio: 1,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
});
