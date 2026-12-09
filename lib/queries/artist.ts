import {
    useQuery,
    useInfiniteQuery,
    useQueryClient,
    InfiniteData,
} from "@tanstack/react-query";
import api from "@/lib/api";
import { Album } from "@/lib/types";

export function useArtist(id: string) {
    return useQuery({
        queryKey: ["artist", id],
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/artists/${id}`, {
                params: { market: "BR" },
                signal,
            });

            const artist = data;
            if (!artist) return null;

            return artist;
        },
        staleTime: 24 * 60 * 60 * 1000, // 24h
    });
}

type AlbumsPage = {
    next: string | null;
    page: number;
    items: Album[];
    total: number;
    limit: number;
    offset: number;
};

export function useArtistAlbuns(
    id: string,
    offset: number = 0,
    limit: number = 50,
) {
    const queryClient = useQueryClient();
    const queryKey = ["artist", id, "albums"];

    const query = useInfiniteQuery({
        queryKey,
        queryFn: async ({ pageParam }) => {
            const { data } = await api.get<AlbumsPage>(
                `/artists/${id}/albums`,
                {
                    params: { p: pageParam },
                },
            );
            return data;
        },
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages, lastPageParam) =>
            lastPage.next ? lastPageParam + 1 : undefined,
        staleTime: 1000 * 60 * 60, // 1h
    });

    const refresh = async () => {
        queryClient.setQueryData<InfiniteData<AlbumsPage, number>>(
            queryKey,
            (old) =>
                old
                    ? {
                          pages: old.pages.slice(0, 1),
                          pageParams: old.pageParams.slice(0, 1),
                      }
                    : old,
        );
        await query.refetch();
    };

    return { ...query, refresh };
}

export function useArtistAlbunsRelative(
    id: string,
    offset: number = 0,
    limit: number = 50,
) {
    return useQuery({
        queryKey: ["artist", id, "albums-relative"],
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/artists/${id}/albums`, {
                params: { market: "BR", offset, limit },
                signal,
            });

            const artistAlbuns = data;
            if (!artistAlbuns) return null;

            return artistAlbuns;
        },
        staleTime: 1 * 60 * 60 * 1000, // 1h
    });
}