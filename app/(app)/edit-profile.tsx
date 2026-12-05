import TextDefault from "@/components/core/text-core";
import EditFavAlbuns from "@/components/profile/edit/edit-fav-albuns";
import EditFavArtists from "@/components/profile/edit/edit-fav-artists";
import EditFavoritesSection from "@/components/profile/edit/edit-favorites-section";
import EditLastFmSection from "@/components/profile/edit/edit-lastfm-section";
import EditLyricsSection, {
    SavedLyrics,
} from "@/components/profile/edit/edit-lyrics-section";
import EditProfileFields, {
    ProfileFormValues,
} from "@/components/profile/edit/edit-profile-fields";
import EditProfileHeader from "@/components/profile/edit/edit-profile-header";
import EditProfileTopBar from "@/components/profile/edit/edit-profile-top-bar";
import { LastFmProfile } from "@/components/profile/edit/lastfm-card";
import api from "@/lib/api";
import { useAvatarPicker, useBannerPicker } from "@/hooks/use-avatar-picker";
import { useUsernameValidation } from "@/hooks/use-username-validation";
import { useCurrentUser } from "@/lib/queries/current-user-profile";
import uploadImageToVercel from "@/lib/util/uploadImage";
import usePalette from "@/lib/util/usePalette";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, View } from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import Animated, {
    useAnimatedScrollHandler,
    useSharedValue,
} from "react-native-reanimated";
import StatusBar from "@/components/core/status-bar";

type CurrentUser = NonNullable<ReturnType<typeof useCurrentUser>["data"]>;

export default function EditProfile() {
    const { data, isLoading, refetch } = useCurrentUser();

    if (isLoading || !data) {
        return <TextDefault>Loading...</TextDefault>;
    }

    return <EditProfileScreen data={data} />;
}

function EditProfileScreen({ data }: { data: CurrentUser }) {
    const router = useRouter();
    const { isLoading, refetch } = useCurrentUser();

    const { data: palette } = usePalette(data.avatar_url, { quality: 10 });

    const { avatar, setAvatar, avatarAsset, pickImage } = useAvatarPicker(
        data.avatar_url ||
            "https://zf4goehfa7fevldb.public.blob.vercel-storage.com/avatar/default",
    );

    const { banner, setBanner, avatarAsset: bannerAsset, pickImage: pickBanner, setBannerNull } = useBannerPicker(
        data.banner_url
    );

    const [form, setForm] = useState<ProfileFormValues>({
        name: data.name || "",
        username: data.username || "",
        pronouns: data.pronouns || "",
        bio: data.bio || "",
        site: data.site || "",
    });
    const [lastfm, setLastFm] = useState<LastFmProfile | null>(
        data.lastfm_username
            ? {
                  name: data.lastfm_username,
                  realname: null,
                  avatar_url: null,
                  playcount: null,
                  country: null,
                  registered: null,
              }
            : null,
    );
    const [albuns, setAlbuns] = useState<any[]>(data.albuns || []);
    const [artists, setArtists] = useState<any[]>(data.artists || []);
    const [lyrics, setLyrics] = useState<SavedLyrics | null>(
        data.lyrics || null,
    );

    const [isSaving, setIsSaving] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    const usernameValidation = useUsernameValidation(
        form.username,
        data.lowername || data.username?.toLowerCase() || "",
    );

    const scrollY = useSharedValue(0);
    const onScroll = useAnimatedScrollHandler((event) => {
        scrollY.value = event.contentOffset.y;
    });

    const updateField = (field: keyof ProfileFormValues, value: string) => {
        setForm((previous) => ({ ...previous, [field]: value }));
    };

    const saveProfile = async () => {
        if (!usernameValidation.canUpdate) {
            Alert.alert(
                "Dados inválidos",
                "Por favor, corrija os erros antes de salvar seu perfil.",
            );
            return;
        }

        try {
            setIsSaving(true);

            let uploadedUrl = avatar;
            if (avatarAsset) {
                uploadedUrl = await uploadImageToVercel(avatarAsset);
                setAvatar(uploadedUrl);
            }

            let bannerUrl = banner;
            if (bannerAsset) {
                bannerUrl = await uploadImageToVercel(bannerAsset);
                setBanner(bannerUrl);
            }

            await api.put("/me", {
                name: form.name.trim(),
                username: form.username.trim(),
                pronouns: form.pronouns,
                bio: form.bio,
                avatar: uploadedUrl,
                banner: bannerUrl,
                site: form.site,
                lastfm: lastfm?.name ?? "",
                albuns,
                artists,
                lyrics,
            });

            refetch(); // Refetch the current user data to get the updated profile

            setIsSaving(false);
            router.push("/(app)/(tabs)/(profile)");
        } catch (error) {
            console.error("Error updating profile:", error);
            Alert.alert(
                "Erro ao atualizar perfil",
                "Não foi possível salvar suas informações.",
            );
            setIsSaving(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, height: "100%", backgroundColor: "#161718" }}
            behavior={"padding"}
        >
            <StatusBar />
            {isSaving && (
                <View
                    style={[
                        StyleSheet.absoluteFill,
                        {
                            justifyContent: "center",
                            alignItems: "center",
                            backgroundColor: "rgba(0,0,0,0.5)",
                            zIndex: 999,
                        },
                    ]}
                >
                    <ActivityIndicator size="large" color="#8065ef" />
                </View>
            )}

            <EditProfileTopBar
                scrollY={scrollY}
                canUpdate={usernameValidation.canUpdate}
                onBack={() => router.back()}
                onSave={saveProfile}
            />

            <Animated.ScrollView
                style={{ flex: 1, paddingBottom: 32 }}
                onScroll={onScroll}
                scrollEventThrottle={16}
                scrollEnabled={!isDragging}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 64 }}
            >
                <EditProfileHeader
                    avatar={avatar}
                    name={form.name}
                    username={form.username}
                    pronouns={form.pronouns}
                    palette={palette!}
                    onPickAvatar={pickImage}
                    banner={banner}
                    onPickBanner={pickBanner}
                    setBannerNull={setBannerNull}
                />

                <EditProfileFields
                    values={form}
                    onChange={updateField}
                    usernameValidation={usernameValidation}
                />

                <EditLyricsSection lyrics={lyrics} setLyrics={setLyrics} />

                <EditLastFmSection profile={lastfm} setProfile={setLastFm} />

                <EditFavoritesSection
                    title="Álbuns Favoritos"
                    emptyText="Adicione seus álbuns favoritos!"
                    items={albuns}
                    setItems={setAlbuns}
                    shape="square"
                    onDragStateChange={setIsDragging}
                    sheetContent={
                        <EditFavAlbuns albuns={albuns} setAlbuns={setAlbuns} />
                    }
                />

                <EditFavoritesSection
                    title="Artistas Favoritos"
                    emptyText="Adicione seus artistas favoritos!"
                    items={artists}
                    setItems={setArtists}
                    shape="circle"
                    onDragStateChange={setIsDragging}
                    sheetContent={
                        <EditFavArtists
                            artists={artists}
                            setArtists={setArtists}
                        />
                    }
                />
            </Animated.ScrollView>
        </KeyboardAvoidingView>
    );
}
