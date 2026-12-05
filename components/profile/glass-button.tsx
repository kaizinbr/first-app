import { Pressable } from "react-native";
import { BlurView } from "expo-blur";
import { SquircleView } from "expo-squircle-view";

export default function GlassButton({
    children,
    onPress,
}: {
    children: React.ReactNode;
    onPress?: () => void;
}) {
    return (
        <Pressable
            onPress={onPress}
            disabled={!onPress}
            hitSlop={8}
            style={{ cursor: "pointer" }}
        >
            <SquircleView
                cornerSmoothing={100}
                style={{
                    width: 40,
                    height: 40,
                    borderRadius: 16,
                    overflow: "hidden",
                    borderWidth: 0.5,
                    borderColor: "rgba(255,255,255,0.12)",
                }}
            >
                <BlurView
                    intensity={40}
                    tint="dark"
                    blurMethod="dimezisBlurView"
                    style={{
                        flex: 1,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "rgba(22,23,24,0.35)",
                    }}
                >
                    {children}
                </BlurView>
            </SquircleView>
        </Pressable>
    );
}