import {
    createContext,
    useCallback,
    useContext,
    useId,
    useMemo,
    useState,
} from "react";
import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { useFocusEffect } from "expo-router";

const TabOverlayContext = createContext<{
    setOverlay: (id: string, node: ReactNode | null) => void;
} | null>(null);

export function TabOverlayProvider({ children }: { children: ReactNode }) {
    const [overlays, setOverlays] = useState<Record<string, ReactNode>>({});

    const setOverlay = useCallback((id: string, node: ReactNode | null) => {
        setOverlays((prev) => {
            if (node === null) {
                const next = { ...prev };
                delete next[id];
                return next;
            }
            return { ...prev, [id]: node };
        });
    }, []);

    const value = useMemo(() => ({ setOverlay }), [setOverlay]);

    return (
        <TabOverlayContext.Provider value={value}>
            {children}
            <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
                {Object.entries(overlays).map(([id, node]) => (
                    <View
                        key={id}
                        pointerEvents="box-none"
                        style={StyleSheet.absoluteFill}
                    >
                        {node}
                    </View>
                ))}
            </View>
        </TabOverlayContext.Provider>
    );
}

export function TabOverlay({ children }: { children: ReactNode }) {
    const context = useContext(TabOverlayContext);
    const id = useId();

    useFocusEffect(
        useCallback(() => {
            context?.setOverlay(id, children);
            return () => context?.setOverlay(id, null);
        }, [context, id, children]),
    );

    return null;
}
