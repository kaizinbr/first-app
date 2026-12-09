import api from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

import { Album, AppleMusicAlbum } from "@/lib/types";

export function useAlbum(id: string): Album | null | any {
    return useQuery({
        queryKey: ["album", id],
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/albums/${id}`, {
                params: { market: "BR" },
                signal,
            });

            const album = data;
            if (!album) return null;

            return album;
        },
        // staleTime: 24 * 60 * 60 * 1000, // 24h
    });
}

export function useAlbumAMData(
    id: string,
    isrc: string,
    artistName: string,
    albumName: string,
): AppleMusicAlbum | null | any {
    return useQuery({
        queryKey: ["album", id, "am", isrc, artistName, albumName],
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/albums/${id}/am`, {
                params: { isrc, artistName, albumName },
                signal,
            });

            const album = data;
            if (!album) return null;

            return album;
        },
        // staleTime: 24 * 60 * 60 * 1000, // 24h
    });
}
