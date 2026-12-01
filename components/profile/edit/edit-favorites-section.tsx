import TextDefault from "@/components/core/text-core";
import EditProfileCard from "@/components/profile/edit/edit-profile-card";
import SortableGrid from "@/components/profile/edit/sortable-grid";
import {
    BottomSheetBackdrop,
    BottomSheetModal,
} from "@gorhom/bottom-sheet";
import {
    Dispatch,
    ReactNode,
    SetStateAction,
    useCallback,
    useMemo,
    useRef,
} from "react";
import { Image, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface FavoriteItem {
    id?: string | number;
    src: string;
}

interface EditFavoritesSectionProps<T extends FavoriteItem> {
    title: string;
    emptyText: string;
    items: T[];
    setItems: Dispatch<SetStateAction<T[]>>;
    shape: "square" | "circle";
    sheetContent: ReactNode;
    onDragStateChange?: (isDragging: boolean) => void;
}

export default function EditFavoritesSection<T extends FavoriteItem>({
    title,
    emptyText,
    items,
    setItems,
    shape,
    sheetContent,
    onDragStateChange,
}: EditFavoritesSectionProps<T>) {
    const insets = useSafeAreaInsets();
    const sheetRef = useRef<BottomSheetModal>(null);
    const snapPoints = useMemo(() => ["85%", "100%"], []);

    const openSheet = useCallback(() => {
        sheetRef.current?.present();
    }, []);

    const keyExtractor = useCallback(
        (item: T) => String(item.id ?? item.src),
        [],
    );

    const renderItem = useCallback(
        (item: T) => (
            <Image
                source={{ uri: item.src }}
                style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: shape === "circle" ? 999 : 8,
                }}
            />
        ),
        [shape],
    );

    return (
        <>
            <EditProfileCard
                title={title}
                headerRight={
                    <Pressable
                        onPress={openSheet}
                        hitSlop={8}
                        style={{
                            backgroundColor: "#8065ef",
                            paddingHorizontal: 12,
                            paddingVertical: 4,
                            borderRadius: 999,
                            cursor: "pointer",
                        }}
                    >
                        <TextDefault
                            style={{
                                color: "#eee",
                                fontSize: 12,
                                fontWeight: "bold",
                            }}
                        >
                            Editar
                        </TextDefault>
                    </Pressable>
                }
            >
                {items.length === 0 ? (
                    <Pressable onPress={openSheet} style={{ cursor: "pointer" }}>
                        <TextDefault style={{ color: "#555" }}>
                            {emptyText}
                        </TextDefault>
                    </Pressable>
                ) : (
                    <>
                        {items.length > 1 ? (
                            <TextDefault
                                style={{
                                    color: "#555",
                                    fontSize: 12,
                                    marginBottom: 8,
                                }}
                            >
                                Segure e arraste para reordenar
                            </TextDefault>
                        ) : null}
                        <SortableGrid
                            data={items}
                            keyExtractor={keyExtractor}
                            renderItem={renderItem}
                            onReorder={setItems}
                            onDragStateChange={onDragStateChange}
                        />
                    </>
                )}
            </EditProfileCard>

            <BottomSheetModal
                ref={sheetRef}
                snapPoints={snapPoints}
                enablePanDownToClose
                topInset={insets.top}
                enableDynamicSizing={false}
                enableOverDrag
                backgroundStyle={{
                    backgroundColor: "#161718",
                    borderRadius: 32,
                }}
                handleIndicatorStyle={{ backgroundColor: "#555" }}
                backdropComponent={(props) => (
                    <BottomSheetBackdrop
                        {...props}
                        disappearsOnIndex={-1}
                        appearsOnIndex={0}
                    />
                )}
            >
                {sheetContent}
            </BottomSheetModal>
        </>
    );
}