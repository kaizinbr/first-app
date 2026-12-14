import TextDefault from "@/components/core/text-core";
import { Album, Review } from "@/lib/types";
import { LinearGradient } from "expo-linear-gradient";
import { Image, StyleSheet, View } from "react-native";
import { StarsIcon } from "@solar-icons/react-native/bold/stars";
import Avatar from "@/components/core/avatar";

type ReviewCardProps = {
    reviewData: Review;
    albumData: Album;
    colorOne: string;
    colorTwo: string;
    width: number;
    extraType?: "comment" | "favorite" | null;
    extraData?: string | null;
};

export default function ReviewCard({
    mode,
    reviewData,
    albumData,
    colorOne,
    colorTwo,
    colorText,
    width,
    extraType = null,
    extraData,
}: {
    mode: "classical" | "modern";
    reviewData: Review;
    albumData: Album;
    colorOne: string;
    colorTwo: string;
    colorText: string;
    width: number;
    extraType?: "comment" | "favorite" | null;
    extraData?: string | null;
}) {
    const height = (width * 16) / 9;
    const s = (n: number) => (n / 312) * width;

    return (
        <>
            {mode === "modern" ? (
                <View style={{ width, height, backgroundColor: colorOne }}>
                    <View
                        style={{
                            width: "100%",
                            height: "100%",
                            zIndex: 1,
                            justifyContent: "flex-start",
                            alignItems: "flex-start",
                            // padding: s(32),
                        }}
                    >
                        <View
                            style={{
                                width: "100%",
                                justifyContent: "center",
                                alignItems: "center",
                                position: "relative",
                                zIndex: 2,
                            }}
                        >
                            {/* <Image
                        source={{ uri: reviewData.Profile.avatar_url }}
                        style={{
                            width: s(28),
                            aspectRatio: 1,
                            borderRadius: s(18 * 0.36),
                            position: "absolute",
                            top: -s(2),
                            zIndex: 2,
                            shadowColor: "rgba(0,0,0,0.5)",
                            shadowOffset: { width: 0, height: s(4) },
                            shadowRadius: s(8),
                            shadowOpacity: 0.5,
                        }}
                        resizeMode="cover"
                    /> */}
                            <Image
                                source={{ uri: albumData.images[0].url }}
                                style={{
                                    width: "100%",
                                    aspectRatio: 1,
                                    // marginTop: s(16),
                                    // borderRadius: s(8),
                                    shadowColor: "rgba(0,0,0,0.5)",
                                    shadowOffset: { width: 0, height: s(4) },
                                    shadowRadius: s(8),
                                    shadowOpacity: 0.5,
                                }}
                                resizeMode="cover"
                            />
                            <View
                                style={{
                                    position: "absolute",
                                    bottom: 0 - 165,
                                    height: 330,
                                    zIndex: 1,
                                    width: "100%",
                                    pointerEvents: "none",
                                }}
                            >
                                <LinearGradient
                                    colors={[
                                        "transparent",
                                        colorOne,
                                        "transparent",
                                    ]}
                                    style={{
                                        height: 330,
                                        width: "100%",
                                    }}
                                />
                            </View>
                        </View>
                        <TextDefault
                            style={{
                                color: colorText,
                                fontSize: s(32),
                                fontWeight: "900",
                                marginTop: s(6),
                                fontFamily: "Walsheim",
                                textAlign: "start",
                                zIndex: 5,
                                paddingHorizontal: s(16),
                                overflow: "visible",
                            }}
                            numberOfLines={2}
                        >
                            {albumData.name}
                        </TextDefault>
                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "flex-start",
                                gap: s(8),
                                zIndex: 5,
                                paddingHorizontal: s(16),
                                // backgroundColor: "pink",
                            }}
                        >
                            <View
                                style={{
                                    gap: s(8),
                                    flex: 1,
                                    paddingRight: s(16),
                                }}
                            >
                                <TextDefault
                                    style={{
                                        color: colorText,
                                        fontSize: s(14),
                                        fontWeight: "500",
                                        marginTop: s(6),
                                        fontFamily: "Walsheim",
                                        textAlign: "start",
                                        zIndex: 5,
                                    }}
                                    numberOfLines={2}
                                >
                                    {albumData.artists[0].name}
                                </TextDefault>
                                <View
                                    style={{
                                        flexDirection: "row",
                                        alignItems: "center",
                                        gap: s(4),
                                    }}
                                >
                                    <Avatar
                                        data={reviewData.Profile}
                                        size={s(24)}
                                    />
                                    <TextDefault
                                        style={{
                                            color: colorText,
                                            fontSize: s(12),
                                            fontWeight: "400",
                                            fontFamily: "Walsheim",
                                            zIndex: 5,
                                        }}
                                    >
                                        {reviewData.Profile.username} avaliou
                                    </TextDefault>
                                </View>
                            </View>

                            {/* Score */}
                            <TextDefault
                                style={{
                                    color: colorText,
                                    fontSize: s(32),
                                    fontWeight: "800",
                                    fontFamily: "Walsheim",
                                    textAlign: "end",
                                    zIndex: 5,
                                    // flex: 1,
                                }}
                            >
                                {Number(reviewData.total).toFixed(0)}
                                <TextDefault
                                    style={{
                                        color: colorText,
                                        fontSize: s(14),
                                        fontWeight: "400",
                                        fontFamily: "Walsheim",
                                        zIndex: 5,
                                    }}
                                >
                                    /100
                                </TextDefault>
                            </TextDefault>
                        </View>

                        <View
                            style={[
                                {
                                    marginTop: s(4),
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: s(8),
                                    paddingHorizontal: s(16),
                                    borderRadius: s(8),
                                    zIndex: 5,
                                    width: "100%",
                                },
                            ]}
                        >
                            <TextDefault
                                style={{
                                    color: colorText,
                                    fontSize: s(12),
                                    fontWeight: "400",
                                    fontFamily: "Walsheim",
                                }}
                                numberOfLines={4}
                            >
                                {reviewData.review?.trim()}
                            </TextDefault>
                        </View>

                        <TextDefault
                            style={{
                                color: colorText,
                                fontSize: s(10),
                                fontWeight: "400",
                                marginTop: s(24),
                                fontFamily: "Walsheim",
                                paddingHorizontal: s(16),
                                position: "absolute",
                                bottom: s(16),
                            }}
                        >
                            Veja mais em whistle.kaizin.work
                        </TextDefault>
                    </View>
                </View>
            ) : (
                <View style={{ width, height, backgroundColor: "#000" }}>
                    <LinearGradient
                        colors={[colorOne, "#000"]}
                        style={[StyleSheet.absoluteFill, { opacity: 0.9 }]}
                    />

                    <View
                        style={{
                            width: "100%",
                            height: "100%",
                            zIndex: 1,
                            justifyContent: "center",
                            alignItems: "center",
                            padding: s(32),
                        }}
                    >
                        <View
                            style={{
                                width: "100%",
                                justifyContent: "center",
                                alignItems: "center",
                                position: "relative",
                            }}
                        >
                            <View
                                style={{
                                    width: s(28),
                                    aspectRatio: 1,
                                    borderRadius: s(18 * 0.36),
                                    position: "absolute",
                                    top: -s(2),
                                    zIndex: 2,
                                    shadowColor: "rgba(0,0,0,0.5)",
                                    shadowOffset: { width: 0, height: s(4) },
                                    shadowRadius: s(8),
                                    shadowOpacity: 0.5,
                                }}
                            >
                                <Avatar
                                    data={reviewData.Profile}
                                    size={s(28)}
                                />
                            </View>
                            <Image
                                source={{ uri: albumData.images[0].url }}
                                style={{
                                    width: "60%",
                                    aspectRatio: 1,
                                    marginTop: s(16),
                                    borderRadius: s(8),
                                    shadowColor: "rgba(0,0,0,0.5)",
                                    shadowOffset: { width: 0, height: s(4) },
                                    shadowRadius: s(8),
                                    shadowOpacity: 0.5,
                                }}
                                resizeMode="cover"
                            />
                        </View>

                        {/* Score */}
                        <TextDefault
                            style={{
                                color: "#eee",
                                fontSize: s(22),
                                fontWeight: "800",
                                marginTop: s(12),
                                fontFamily: "Walsheim",
                            }}
                        >
                            {Number(reviewData.total).toFixed(1)}/100
                        </TextDefault>

                        {/* "X avaliou" */}
                        <TextDefault
                            style={{
                                color: "#eee",
                                fontSize: s(12),
                                fontWeight: "400",
                                marginTop: s(12),
                                fontFamily: "Walsheim",
                            }}
                        >
                            {reviewData.Profile.name} avaliou
                        </TextDefault>

                        {/* Album name */}
                        <TextDefault
                            style={{
                                color: "#eee",
                                fontSize: s(12),
                                fontWeight: "700",
                                marginTop: s(6),
                                fontFamily: "Walsheim",
                                textAlign: "center",
                            }}
                            numberOfLines={2}
                        >
                            {albumData.name}
                        </TextDefault>

                        <TextDefault
                            style={{
                                color: "#989898",
                                fontSize: s(12),
                                fontWeight: "400",
                                marginTop: s(4),
                                fontFamily: "Walsheim",
                            }}
                            numberOfLines={2}
                        >
                            {albumData.artists[0].name}
                        </TextDefault>

                        {/* --- OPÇÃO SELECIONADA --- */}
                        {extraType === "comment" && extraData && (
                            <View
                                style={[
                                    {
                                        marginTop: s(16),
                                        flexDirection: "row",
                                        alignItems: "center",
                                        gap: s(8),
                                        backgroundColor: "#161718",
                                        padding: s(12),
                                        borderRadius: s(8),
                                    },
                                ]}
                            >
                                <TextDefault
                                    style={{
                                        color: "#eee",
                                        fontSize: s(10),
                                        fontWeight: "400",
                                        fontFamily: "Walsheim",
                                    }}
                                    numberOfLines={3}
                                >
                                    {extraData}
                                </TextDefault>
                            </View>
                        )}

                        {extraType === "favorite" && extraData && (
                            <View
                                style={[
                                    {
                                        marginTop: s(16),
                                        flexDirection: "row",
                                        alignItems: "center",
                                        gap: s(8),
                                        backgroundColor: "#161718",
                                        padding: s(12),
                                        borderRadius: s(8),
                                    },
                                ]}
                            >
                                <StarsIcon size={s(24)} color="#8065ef" />
                                <View>
                                    <TextDefault
                                        style={{
                                            color: "#989898",
                                            fontSize: s(10),
                                            fontWeight: "400",
                                            fontFamily: "Walsheim",
                                        }}
                                        numberOfLines={1}
                                    >
                                        Música favorita
                                    </TextDefault>
                                    <TextDefault
                                        style={{
                                            color: "#eee",
                                            fontSize: s(10),
                                            fontWeight: "400",
                                            fontFamily: "Walsheim",
                                        }}
                                        numberOfLines={1}
                                    >
                                        {extraData}
                                    </TextDefault>
                                </View>
                            </View>
                        )}

                        <TextDefault
                            style={{
                                color: "#989898",
                                fontSize: s(10),
                                fontWeight: "400",
                                marginTop: s(24),
                                fontFamily: "Walsheim",
                            }}
                        >
                            Veja mais em whistle.kaizin.work
                        </TextDefault>
                    </View>
                </View>
            )}
        </>
    );
}

const styles = StyleSheet.create({
    blob: {
        position: "absolute",
        borderRadius: 999,
        opacity: 0.6,
    },
    section: {
        backgroundColor: "#161718",
        padding: 12,
        borderRadius: 8,
        marginTop: 16,
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
});
