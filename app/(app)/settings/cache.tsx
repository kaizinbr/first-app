import { useCallback, useState, type ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AltArrowLeftIcon } from "@solar-icons/react-native/outline/alt-arrow-left";

import ConfirmModal from "@/components/core/confirm-modal";
import TextDefault from "@/components/core/text-core";
import CacheGroupTitle from "@/components/settings/cache-group-title";
import { useCacheManager } from "@/lib/queries/use-cache-manager";
import { formatBytes } from "@/lib/util/format-bytes";

type Target = { type: "group"; key: string } | { type: "images" } | { type: "all" };

function Row({
    title,
    subtitle,
    onClear,
}: {
    title: ReactNode;
    subtitle: string;
    onClear: () => void;
}) {
    return (
        <View style={styles.row}>
            <View style={{ flex: 1, gap: 2 }}>
                {title}
                <TextDefault style={styles.subtitle}>{subtitle}</TextDefault>
            </View>
            <Pressable
                onPress={onClear}
                hitSlop={8}
                style={({ pressed }) => [
                    styles.clearButton,
                    { opacity: pressed ? 0.6 : 1 },
                ]}
            >
                <TextDefault style={styles.clearText}>Limpar</TextDefault>
            </Pressable>
        </View>
    );
}

export default function CacheScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { groups, diskBytes, measure, clear, clearAll } = useCacheManager();

    const [target, setTarget] = useState<Target>({ type: "all" });
    const [open, setOpen] = useState(false);

    useFocusEffect(
        useCallback(() => {
            measure();
        }, [measure]),
    );

    const totalBytes = groups.reduce((sum, group) => sum + group.bytes, 0);

    function ask(next: Target) {
        setTarget(next);
        setOpen(true);
    }

    async function clearImages() {
        await Image.clearDiskCache();
        await Image.clearMemoryCache();
    }

    async function confirm() {
        if (target.type === "group") {
            clear([target.key]);
        } else if (target.type === "images") {
            await clearImages();
        } else {
            await clearAll();
            await clearImages();
        }
        setOpen(false);
    }

    return (
        <View style={styles.container}>
            <Pressable
                onPress={() => router.back()}
                style={[styles.backButton, { top: insets.top + 4 }]}
            >
                <AltArrowLeftIcon size={32} color="#eee" />
            </Pressable>

            <ScrollView
                contentContainerStyle={{
                    gap: 16,
                    padding: 16,
                    paddingTop: insets.top + 50,
                    paddingBottom: insets.bottom + 32,
                }}
                showsVerticalScrollIndicator={false}
            >
                <View style={[styles.section, { padding: 16, gap: 4 }]}>
                    <TextDefault style={styles.subtitle}>
                        Dados salvos no aparelho
                    </TextDefault>
                    <TextDefault style={styles.total}>
                        {formatBytes(totalBytes)}
                    </TextDefault>
                    <TextDefault style={styles.subtitle}>
                        {formatBytes(diskBytes)} ocupados em disco. O tamanho
                        dos dados é uma estimativa.
                    </TextDefault>
                </View>

                <View style={styles.section}>
                    {groups.length === 0 && (
                        <View style={{ padding: 16 }}>
                            <TextDefault style={styles.subtitle}>
                                Nenhum dado em cache.
                            </TextDefault>
                        </View>
                    )}
                    {groups.map((group, index) => (
                        <View key={group.key}>
                            {index > 0 && <View style={styles.divider} />}
                            <Row
                                title={<CacheGroupTitle name={group.key} />}
                                subtitle={`${group.queries} ${group.queries === 1 ? "item" : "itens"} · ${formatBytes(group.bytes)}`}
                                onClear={() =>
                                    ask({ type: "group", key: group.key })
                                }
                            />
                        </View>
                    ))}
                </View>

                <View style={styles.section}>
                    <Row
                        title={<CacheGroupTitle name="images" />}
                        subtitle="Capas, fotos e avatares"
                        onClear={() => ask({ type: "images" })}
                    />
                </View>

                <View style={styles.section}>
                    <Pressable
                        style={({ pressed }) => [
                            styles.row,
                            {
                                backgroundColor: pressed
                                    ? "rgba(255, 255, 255, 0.05)"
                                    : "transparent",
                            },
                        ]}
                        onPress={() => ask({ type: "all" })}
                    >
                        <TextDefault style={styles.dangerText}>
                            Limpar todo o cache
                        </TextDefault>
                    </Pressable>
                </View>
            </ScrollView>

            <ConfirmModal
                visible={open}
                title={
                    target.type === "all"
                        ? "Limpar todo o cache"
                        : target.type === "images"
                          ? "Limpar imagens"
                          : "Limpar dados"
                }
                message={
                    target.type === "all"
                        ? "Os dados e as imagens salvos serão apagados e baixados de novo conforme você usar o app."
                        : target.type === "images"
                          ? "As imagens salvas no aparelho serão baixadas de novo quando aparecerem na tela."
                          : "Esses dados serão baixados de novo quando você precisar deles."
                }
                confirmLabel="Limpar"
                cancelLabel="Cancelar"
                confirmDestructive
                onConfirm={confirm}
                onCancel={() => setOpen(false)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: "100%",
    },
    backButton: {
        position: "absolute",
        left: 16,
        zIndex: 11,
        width: 40,
        height: 40,
        justifyContent: "center",
    },
    section: {
        backgroundColor: "#212223",
        borderRadius: 12,
        overflow: "hidden",
    },
    row: {
        padding: 16,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    divider: {
        height: 1,
        backgroundColor: "#2c2d2e",
        marginHorizontal: 16,
    },
    subtitle: {
        color: "#989898",
        fontSize: 12,
    },
    total: {
        color: "#eee",
        fontSize: 28,
        fontWeight: "bold",
    },
    clearButton: {
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 32,
        backgroundColor: "#2a2b2c",
    },
    clearText: {
        color: "#8065ef",
        fontSize: 14,
        fontWeight: "700",
    },
    dangerText: {
        color: "#fa5252",
        fontSize: 16,
    },
});