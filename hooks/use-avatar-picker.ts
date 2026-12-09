import * as ImagePicker from "expo-image-picker";
import { useCallback, useState } from "react";
import { Alert, AppState } from "react-native";

export function useAvatarPicker(initialAvatar: string) {
    const [avatar, setAvatar] = useState(initialAvatar);
    const [avatarAsset, setAvatarAsset] =
        useState<ImagePicker.ImagePickerAsset | null>(null);

    const pickImage = useCallback(async () => {
        if (AppState.currentState !== "active") return;

        // Pequeno delay pra garantir que a Activity está pronta
        await new Promise((resolve) => setTimeout(resolve, 150));

        const permissionResult =
            await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permissionResult.granted) {
            Alert.alert(
                "Permission required",
                "Permission to access the media library is required.",
            );
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (result.canceled) return;

        const asset = result.assets[0];
        const fileSizeMB = asset.fileSize ? asset.fileSize / (1024 * 1024) : 0;

        if (fileSizeMB > 5) {
            Alert.alert(
                "Imagem muito grande",
                "Por favor, escolha uma imagem com menos de 5MB.",
            );
            return;
        }

        setAvatarAsset(asset);
        setAvatar(asset.uri);
    }, []);

    return { avatar, setAvatar, avatarAsset, pickImage };
}

export function useBannerPicker(initialBanner: string) {
    const [banner, setBanner] = useState(initialBanner);
    const [avatarAsset, setAvatarAsset] =
        useState<ImagePicker.ImagePickerAsset | null>(null);

    const pickImage = useCallback(async ( type: "pic" | "gif" = "pic" ) => {
        if (AppState.currentState !== "active") return;

        // Pequeno delay pra garantir que a Activity está pronta
        await new Promise((resolve) => setTimeout(resolve, 150));

        const permissionResult =
            await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permissionResult.granted) {
            Alert.alert(
                "Permission required",
                "Permission to access the media library is required.",
            );
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: type === "pic" ? true : false,
            aspect: [2.5, 1],
            quality: 1.0,
            
        });

        if (result.canceled) return;

        const asset = result.assets[0];
        const fileSizeMB = asset.fileSize ? asset.fileSize / (1024 * 1024) : 0;

        if (fileSizeMB > 5) {
            Alert.alert(
                "Imagem muito grande",
                "Por favor, escolha uma imagem com menos de 5MB.",
            );
            return;
        }

        setAvatarAsset(asset);
        setBanner(asset.uri);
        console.log("Banner asset:", asset);
        console.log("Banner URI:", asset.uri);
    }, []);

    const setBannerNull = useCallback(() => {
        setBanner("");
        setAvatarAsset(null);
    }, []);

    return { banner, setBanner, avatarAsset, pickImage, setBannerNull };
}