import { useCallback, useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Keyboard,
    Pressable,
    StyleSheet,
    useWindowDimensions,
    View,
} from "react-native";
import {
    EnrichedMarkdownTextInput,
    type EnrichedMarkdownTextInputInstance,
    type StyleState,
} from "react-native-enriched-markdown";

// 1. Imports ajustados para o padrão da nova biblioteca
import { useKeyboardHandler } from "react-native-keyboard-controller";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
} from "react-native-reanimated";

import { Plane2Icon } from "@solar-icons/react-native/bold/plane-2";
import { TextBoldSquareIcon } from "@solar-icons/react-native/bold/text-bold-square";
import { TextBoldSquareIcon as TextBoldSquareOutline } from "@solar-icons/react-native/linear/text-bold-square";
import { TextItalicSquareIcon } from "@solar-icons/react-native/bold/text-italic-square";
import { TextItalicSquareIcon as TextItalicSquareOutline } from "@solar-icons/react-native/linear/text-italic-square";

import { useCurrentUser } from "@/lib/queries/current-user-profile";

import { AvatarNoPress } from "@/components/core/avatar";
import TextDefault from "@/components/core/text-core";
import api from "@/lib/api";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Suggestion {
    id: string;
    username: string;
    name: string;
    avatar_url: string;
}

import { useBottomTabBarHeight } from "expo-router/build/layouts/TabsClient.js";

const MENTION_REGEX = /@(\w+)$/;

export function CommentInput({
    reviewId,
    parentId,
    onCommentPosted,
}: {
    reviewId: string;
    parentId?: string;
    onCommentPosted?: () => void;
}) {
    const ref = useRef<EnrichedMarkdownTextInputInstance>(null);
    const insets = useSafeAreaInsets();
    const { height: windowHeight } = useWindowDimensions();

    const { data, isLoading } = useCurrentUser();

    const [styleState, setStyleState] = useState<StyleState | null>(null);
    const [markdown, setMarkdown] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [keyboardVisible, setKeyboardVisible] = useState(false);

    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [mentionQuery, setMentionQuery] = useState<string | null>(null);
    const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    const keyboardHeight = useSharedValue(0);
    const tabBarHeight = useBottomTabBarHeight();

    useEffect(() => {
        const showSub = Keyboard.addListener("keyboardDidShow", () =>
            setKeyboardVisible(true),
        );
        const hideSub = Keyboard.addListener("keyboardDidHide", () =>
            setKeyboardVisible(false),
        );
        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);

    useKeyboardHandler(
        {
            onMove: (event) => {
                "worklet";
                keyboardHeight.value = Math.max(event.height, 0);
            },
            onEnd: (event) => {
                "worklet";
                keyboardHeight.value = Math.abs(event.height);
            },
        },
        [],
    );

    const containerStyle = useAnimatedStyle(() => {
        const kbHeight = keyboardHeight.value;
        const isKeyboardOpen = kbHeight > 0;
        return {
            bottom: isKeyboardOpen ? kbHeight + 8 : tabBarHeight + 16,
        };
    });

    const sheetStyle = useAnimatedStyle(() => {
        const kbHeight = keyboardHeight.value;
        const isKeyboardOpen = kbHeight > 0;

        return {
            paddingBottom: isKeyboardOpen ? 0 : 0,
        };
    });

    const handleDismiss = useCallback(() => {
        ref.current?.blur?.();
        Keyboard.dismiss();
    }, []);

    const handleChangeMarkdown = useCallback((text: string) => {
        setMarkdown(text);

        const match = text.match(MENTION_REGEX);
        if (match) {
            const query = match[1];
            setMentionQuery(query);

            if (searchTimeout.current) clearTimeout(searchTimeout.current);
            searchTimeout.current = setTimeout(async () => {
                if (query.length < 1) {
                    setSuggestions([]);
                    return;
                }
                try {
                    const result = await api.get(`/users?q=${query}&limit=5`);
                    setSuggestions(result.data.profiles);
                } catch {
                    setSuggestions([]);
                }
            }, 300);
        } else {
            setMentionQuery(null);
            setSuggestions([]);
        }
    }, []);

    const handleSelectMention = useCallback(
        (user: Suggestion) => {
            const newMarkdown = markdown.replace(
                MENTION_REGEX,
                `[@${user.username}](${user.id}) `,
            );
            setSuggestions([]);
            setMentionQuery(null);
            ref.current?.setValue?.(newMarkdown);
            setMarkdown(newMarkdown);
        },
        [markdown],
    );

    const handleSubmit = useCallback(async () => {
        const body = markdown.trim();
        if (!body || submitting) return;

        setSubmitting(true);
        try {
            await api.post(`/reviews/${reviewId}/comment`, {
                body,
                ...(parentId && { parentId }),
            });
            ref.current?.setValue?.("");
            setMarkdown("");
            ref.current?.blur?.();
            Keyboard.dismiss();
            onCommentPosted?.();
        } catch (err) {
            // trate o erro com toast/alert conforme seu padrão
        } finally {
            setSubmitting(false);
        }
    }, [markdown, submitting, reviewId, parentId, onCommentPosted]);

    return (
        <Animated.View
            pointerEvents="box-none"
            style={[styles.container, containerStyle]}
        >
            {keyboardVisible && (
                <Pressable
                    onPress={handleDismiss}
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: windowHeight,
                    }}
                />
            )}

            <Animated.View style={[styles.sheet, sheetStyle]}>
                {suggestions.length > 0 && (
                    <View style={styles.suggestions}>
                        <FlatList
                            data={suggestions}
                            keyExtractor={(item) => item.id}
                            keyboardShouldPersistTaps="always"
                            renderItem={({ item }) => (
                                <Pressable
                                    style={styles.suggestionItem}
                                    onPress={() => handleSelectMention(item)}
                                >
                                    <AvatarNoPress data={item} size={28} />
                                    <View
                                        style={{
                                            flexDirection: "column",
                                            gap: 2,
                                        }}
                                    >
                                        <TextDefault
                                            style={styles.suggestionText}
                                        >
                                            {item.name}
                                        </TextDefault>
                                        <TextDefault
                                            style={[
                                                styles.suggestionText,
                                                { color: "#888", fontSize: 12 },
                                            ]}
                                        >
                                            @{item.username}
                                        </TextDefault>
                                    </View>
                                </Pressable>
                            )}
                        />
                    </View>
                )}

                <View
                    style={[
                        styles.row,
                        { flexDirection: keyboardVisible ? "column" : "row" },
                    ]}
                >
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 8,
                            flex: 1,
                        }}
                    >
                        <AvatarNoPress data={data} size={36} />
                        <EnrichedMarkdownTextInput
                            ref={ref}
                            placeholder="Adicione um comentário..."
                            placeholderTextColor="#555"
                            onChangeState={setStyleState}
                            onChangeMarkdown={handleChangeMarkdown}
                            style={styles.input}
                            markdownStyle={{
                                strong: { color: "#fff" },
                                em: { color: "#aaa" },
                                link: { color: "#8065ef", underline: false },
                            }}
                            multiline
                            scrollEnabled={true}
                        />
                    </View>
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 8,
                            flex: keyboardVisible ? 1 : 0,
                            width: keyboardVisible ? "100%" : "auto",
                            justifyContent: keyboardVisible
                                ? "space-between"
                                : "flex-end",
                        }}
                    >
                        {keyboardVisible && (
                            <View
                                style={{
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 8,
                                }}
                            >
                                <Pressable
                                    onPress={() => ref.current?.toggleBold()}
                                    hitSlop={8}
                                    style={styles.toolbarBtn}
                                >
                                    {styleState?.bold.isActive ? (
                                        <TextBoldSquareIcon
                                            size={22}
                                            color="#fff"
                                        />
                                    ) : (
                                        <TextBoldSquareOutline
                                            size={22}
                                            color="#888"
                                        />
                                    )}
                                </Pressable>
                                <Pressable
                                    onPress={() => ref.current?.toggleItalic()}
                                    hitSlop={8}
                                    style={styles.toolbarBtn}
                                >
                                    {styleState?.italic.isActive ? (
                                        <TextItalicSquareIcon
                                            size={22}
                                            color="#fff"
                                        />
                                    ) : (
                                        <TextItalicSquareOutline
                                            size={22}
                                            color="#888"
                                        />
                                    )}
                                </Pressable>
                            </View>
                        )}
                        <Pressable
                            onPress={handleSubmit}
                            disabled={!markdown.trim() || submitting}
                            hitSlop={8}
                            style={[
                                styles.toolbarSendBtn,
                                {
                                    backgroundColor: markdown.trim()
                                        ? "#8065ef"
                                        : "#333",
                                },
                            ]}
                        >
                            {submitting ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (
                                <Plane2Icon
                                    size={20}
                                    color={markdown.trim() ? "#fff" : "#999"}
                                />
                            )}
                        </Pressable>
                    </View>
                </View>
                {/* <View style={styles.row}>
                    <AvatarNoPress
                        data={data}
                        size={28}
                    />
                    <EnrichedMarkdownTextInput
                        ref={ref}
                        placeholder="Adicione um comentário..."
                        placeholderTextColor="#555"
                        onChangeState={setStyleState}
                        onChangeMarkdown={handleChangeMarkdown}
                        style={styles.input}
                        markdownStyle={{
                            strong: { color: "#fff" },
                            em: { color: "#aaa" },
                            link: { color: "#8065ef", underline: false },
                        }}
                        multiline
                        scrollEnabled={true}
                    />

                    <Pressable
                        onPress={handleSubmit}
                        disabled={!markdown.trim() || submitting}
                        hitSlop={8}
                        style={[
                            styles.toolbarSendBtn,
                            {
                                backgroundColor: markdown.trim()
                                    ? "#8065ef"
                                    : "#333",
                            },
                        ]}
                    >
                        {submitting ? (
                            <ActivityIndicator size="small" color="#fff" />
                        ) : (
                            <Plane2Icon
                                size={20}
                                color={markdown.trim() ? "#fff" : "#999"}
                            />
                        )}
                    </Pressable>
                </View> */}
            </Animated.View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        left: 8,
        right: 8,
        justifyContent: "flex-end",
        zIndex: 10,
        backgroundColor: "#212223",
        borderRadius: 18,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#333",
    },
    sheet: {
        backgroundColor: "#212223",
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: "#222",
    },
    row: {
        flexDirection: "row",
        alignItems: "flex-end",
        gap: 8,
        paddingHorizontal: 8,
        paddingVertical: 10,
        // Removi a borda daqui e passei para o sheet para um visual mais contínuo
    },
    toolbarBtn: {
        paddingBottom: 2,
        minHeight: 36,
        alignItems: "flex-end",
        justifyContent: "flex-end",
    },
    toolbarSendBtn: {
        padding: 8,
        borderRadius: 999,
        alignItems: "center",
        justifyContent: "center",
        height: 36,
        width: 36,
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: "#fff",
        maxHeight: 100,
        minHeight: 28,
    },
    suggestions: {
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderColor: "#333",
        marginBottom: 8, // Dei um pequeno respiro extra entre os mentions e a barra
        marginTop: 8,
        maxHeight: 160,
        overflow: "hidden",
    },
    suggestionItem: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: "#222",
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    suggestionText: {
        color: "#fff",
        fontSize: 14,
    },
});
