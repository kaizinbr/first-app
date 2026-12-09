import api from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

import { AppleMusicTrack, Lyrics } from "@/lib/types";

export function useTrack(id: string): AppleMusicTrack | null | any {
    return useQuery({
        queryKey: ["track", id],
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/tracks/${id}`, {
                params: { market: "BR" },
                signal,
            });

            const album = data;
            if (!album) return null;

            return album;
        },
        staleTime: 24 * 60 * 60 * 1000, // 24h
    });
}

export function useTrackLyrics(id: string): Lyrics | null | any {
    return useQuery({
        queryKey: ["track", id, "lyrics"],
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/lyrics/${id}`, {
                signal,
            });

            const album = data;
            if (!album) return null;

            return album;
        },
        // staleTime: 24 * 60 * 60 * 1000, // 24h
    });
}
