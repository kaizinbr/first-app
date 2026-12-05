import { authClient } from "@/lib/auth-client";
import { File } from "expo-file-system";
import { ImagePickerAsset } from "expo-image-picker";
import { fetch } from "expo/fetch";

export default async function uploadImageToVercel(asset: ImagePickerAsset) {
    const filename = asset.fileName || "avatar.jpg";

    // Aponta pro arquivo já existente no cache do ImagePicker
    const file = new File(asset.uri);

    const formData = new FormData();
    formData.append("file", file);

    console.log("Uploading image to Vercel:", filename);
    const cookies = await authClient.getCookie();
    const response = await fetch(
        `https://api.kaizin.work/api/avatar/upload?filename=${filename}`,
        {
            method: "PUT",
            body: formData,
            credentials: "omit",
            headers: {
                Cookie: cookies,
                Accept: "application/json",
            },
        },
    );

    if (!response.ok) throw new Error("Falha ao subir a imagem");

    const data = await response.json();
    return data.url;
}


export async function uploadBannerToVercel(asset: ImagePickerAsset) {
    const filename = asset.fileName || "banner.jpg";

    // Aponta pro arquivo já existente no cache do ImagePicker
    const file = new File(asset.uri);

    const formData = new FormData();
    formData.append("file", file);

    console.log("Uploading image to Vercel:", filename);
    const cookies = await authClient.getCookie();
    const response = await fetch(
        `https://api.kaizin.work/api/avatar/banner?filename=${filename}`,
        {
            method: "PUT",
            body: formData,
            credentials: "omit",
            headers: {
                Cookie: cookies,
                Accept: "application/json",
            },
        },
    );

    if (!response.ok) throw new Error("Falha ao subir a imagem");

    const data = await response.json();
    return data.url;
}
