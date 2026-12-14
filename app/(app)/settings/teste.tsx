import { useState } from "react";
import { View } from "react-native";
import { GalleryStackCarousel } from "@/components/test/GalleryStackCarousel";
import { CarouselBackdrop } from "@/components/test/CarouselBackdrop";

const ITEMS = [
    
        {
            id: "1",
            title: "FILM NOIR",
            artist: "Faouzia",
            src: "https://i.scdn.co/image/ab67616d0000b2736224a61efd4fe783c1832bd7",
            darkVibrant: "#424242",
            lightVibrant: "#bcbcbc",
            textColor: "text-black",
            album_id: "0FffqcK2whBazSFcAIxebQ",
        },
        {
            id: "2",
            title: "PERFECT STORM",
            artist: "TOMORROW X TOGETHER",
            src: "https://i.scdn.co/image/ab67616d0000b2737bd5372d3fd63e9f523113a4",
            darkVibrant: "#0c4474",
            lightVibrant: "#89bcd6",
            textColor: "text-black",
            album_id: "0GiFQ9l5vsV257q8URl6XJ",
        },
        {
            id: "3",
            title: "FIRESTARTER",
            artist: "K/DA",
            src: "https://i.scdn.co/image/ab67616d0000b2730801a2b0a164b9a95f90838f",
            darkVibrant: "#782b32",
            lightVibrant: "#f48cbc",
            textColor: "text-black",
            album_id: "1trz2cTNpf94R6DdHciSbS",
        },
        {
            id: "4",
            title: "Lovesick",
            artist: "CHAERYEONG",
            src: "https://i.scdn.co/image/ab67616d0000b273d630af07c53b0173305089ee",
            darkVibrant: "#7e7638",
            lightVibrant: "#dcca68",
            textColor: "text-black",
            album_id: "1OGEZLgU1QdQ1N6e0ZIF0p",
        },
        {
            id: "5",
            title: "The Girl Of Your Dreams",
            artist: "Ashe",
            src: "https://i.scdn.co/image/ab67616d0000b273efe09b635b15763133198101",
            darkVibrant: "#66391c",
            lightVibrant: "#d5aea4",
            textColor: "text-black",
            album_id: "03HD0ohJOvejRoesXWKZFl",
        },
        {
            id: "6",
            title: "I think I spoke too soon",
            artist: "Rachel Chinouriri",
            src: "https://i.scdn.co/image/ab67616d0000b273b68a7b6622190ee15c0b7873",
            darkVibrant: "#071c5a",
            lightVibrant: "#969de2",
            textColor: "text-black",
            album_id: "354hclDfb4GX3gIXwYknTL",
        },
        {
            id: "7",
            title: "you seem pretty sad for a girl so in love",
            artist: "Olivia Rodrigo",
            src: "https://i.scdn.co/image/ab67616d0000b2735cf234eeb7a2edf44bf64a46",
            darkVibrant: "#84543c",
            lightVibrant: "#edbaa7",
            textColor: "text-black",
            album_id: "3WZZF72ihlKPZBS4zSsNHl",
        },
        {
            id: "8",
            title: "PRIMA",
            artist: "ADÉLA",
            src: "https://i.scdn.co/image/ab67616d0000b273ac9d5d5263e9f03802d6864c",
            darkVibrant: "#7d1f33",
            lightVibrant: "#e2a096",
            textColor: "text-black",
            album_id: "2yDFVH9CeOHt0sc9eI0aBs",
        },
        {
            id: "9",
            title: "petal",
            artist: "Ariana Grande",
            src: "https://i.scdn.co/image/ab67616d0000b2738baf677ee2d8dda6cc9fcbd7",
            darkVibrant: "#424242",
            lightVibrant: "#bcbcbc",
            textColor: "text-black",
            album_id: "2k4FmEtXR0WiDW0Ac2QArT",
        },
        {
            id: "10",
            title: "Memórias Póstumas",
            artist: "Jão",
            src: "https://i.scdn.co/image/ab67616d0000b27326110f06ccf587b0a465f873",
            darkVibrant: "#442418",
            lightVibrant: "#dcae9c",
            textColor: "text-black",
            album_id: "37oi5fAM46AtRr3bXNj8M3",
        },
        {
            id: "11",
            title: "Wishbone Deluxe",
            artist: "Conan Gray",
            src: "https://i.scdn.co/image/ab67616d0000b273c439f41d7eca82a31b3e21d1",
            darkVibrant: "#0b4a64",
            lightVibrant: "#a3c4d5",
            textColor: "text-black",
            album_id: "01FqYKXIKnGNh2dqdB4fjD",
        },
        {
            id: "12",
            title: "HADES",
            artist: "Melanie Martinez",
            src: "https://i.scdn.co/image/ab67616d0000b2737d4c51c8870e33279962f9a3",
            darkVibrant: "#583c28",
            lightVibrant: "#d4ac86",
            textColor: "text-black",
            album_id: "7jwikgbD6e5Oht9gJzaR3l",
        },
        {
            id: "13",
            title: "DIRTY BLONDE",
            artist: "Bebe Rexha",
            src: "https://i.scdn.co/image/ab67616d0000b273855eca6b0b66944a7682c3b9",
            darkVibrant: "#5a3826",
            lightVibrant: "#d5baa4",
            textColor: "text-black",
            album_id: "2VcEHKTpMRNDRsWZ1cB8tG",
        },
];

export default function App() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <View style={{ flex: 1, backgroundColor: "#161718" }}>
            <CarouselBackdrop
                // images={ITEMS.map((i) => i.src)}
                colors={ITEMS.map((i) => ({
                    darkVibrant: i.darkVibrant,
                    lightVibrant: i.lightVibrant,
                    textColor: i.textColor,
                }))}
                currentIndex={activeIndex}
                // height={"100%"}
                backgroundColor="#000"
                blurIntensity={100}
            />
            <View style={{ marginTop: 124 }}>
                <GalleryStackCarousel
                    items={ITEMS}
                    onIndexChange={setActiveIndex}
                    onPressItem={(item) => console.log("Pressed", item.id)}
                />
            </View>
        </View>
    );
}
