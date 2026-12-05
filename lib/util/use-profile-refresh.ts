import { useCallback, useState } from "react";

import { useCurrentUser } from "@/lib/queries/current-user-profile";
import {
    useUser,
    useUserWishlist,
    useUserFollowers,
    useUserFollowings,
} from "@/lib/queries/user";
import { useLastfm } from "@/lib/queries/lastfm";
import {
    useLastfmGenres,
    useLastfmSummary,
    useLastfmTop,
} from "@/lib/queries/lastfm-stats";

export default function useProfileRefresh(id: string) {
    const { refetch } = useUser(id);
    const { refetch: refetchCurrentUser } = useCurrentUser();
    const { refetch: refetchFollowers } = useUserFollowers(id);
    const { refetch: refetchFollowings } = useUserFollowings(id);
    const { refetch: refetchWishlist } = useUserWishlist(id);
    const { refetch: refetchLastfm } = useLastfm(id);
    const { refetch: refetchLastfmTopArtists } = useLastfmTop(id, "artists", {
        period: "1month",
    });
    const { refetch: refetchLastfmTopAlbums } = useLastfmTop(id, "albums", {
        period: "1month",
    });
    const { refetch: refetchLastfmTopTracks } = useLastfmTop(id, "tracks", {
        period: "1month",
    });
    const { refetch: refetchLastfmGenres } = useLastfmGenres(id, {
        period: "1month",
    });
    const { refetch: refetchLastfmSummary } = useLastfmSummary(id, {
        period: "1month",
    });

    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await Promise.allSettled([
            refetch(),
            refetchCurrentUser(),
            refetchFollowers(),
            refetchFollowings(),
            refetchWishlist(),
            refetchLastfm(),
            refetchLastfmTopArtists(),
            refetchLastfmTopAlbums(),
            refetchLastfmTopTracks(),
            refetchLastfmGenres(),
            refetchLastfmSummary(),
        ]);
        setRefreshing(false);
    }, [
        refetch,
        refetchCurrentUser,
        refetchFollowers,
        refetchFollowings,
        refetchWishlist,
        refetchLastfm,
        refetchLastfmTopArtists,
        refetchLastfmTopAlbums,
        refetchLastfmTopTracks,
        refetchLastfmGenres,
        refetchLastfmSummary,
    ]);

    return { refreshing, onRefresh };
}