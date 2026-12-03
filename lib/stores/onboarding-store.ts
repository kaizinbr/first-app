import api from "@/lib/api";
import type { ImagePickerAsset } from "expo-image-picker";
import { create } from "zustand";

type OnboardingState = {
    ready: boolean;
    name: string;
    username: string;
    initialLowername: string;
    pronouns: string;
    avatar: string;
    avatarAsset: ImagePickerAsset | null;
    lastfmUsername: string;
    setName: (name: string) => void;
    setUsername: (username: string) => void;
    setPronouns: (pronouns: string) => void;
    setLastfmUsername: (lastfmUsername: string) => void;
    setAvatar: (avatar: string, avatarAsset: ImagePickerAsset) => void;
    load: () => Promise<void>;
    reset: () => void;
};

const emptyState = {
    ready: false,
    name: "",
    username: "",
    initialLowername: "",
    pronouns: "",
    avatar: "",
    avatarAsset: null,
    lastfmUsername: "",
};

export const useOnboardingStore = create<OnboardingState>((set) => ({
    ...emptyState,
    setName: (name) => set({ name }),
    setUsername: (username) => set({ username }),
    setPronouns: (pronouns) => set({ pronouns }),
    setLastfmUsername: (lastfmUsername) => set({ lastfmUsername }),
    setAvatar: (avatar, avatarAsset) => set({ avatar, avatarAsset }),
    load: async () => {
        try {
            const response = await api.get("/me");
            set({
                name: response.data.name ?? "",
                username: response.data.username ?? "",
                initialLowername:
                    response.data.lowername ||
                    response.data.username?.toLowerCase() ||
                    "",
                pronouns: response.data.pronouns ?? "",
                avatar: response.data.avatar_url ?? "",
                lastfmUsername: response.data.lastfm_username ?? "",
            });
        } catch (error) {
            console.error("Error fetching profile data:", error);
        } finally {
            set({ ready: true });
        }
    },
    reset: () => set(emptyState),
}));