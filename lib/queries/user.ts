import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export function useUser(id: string) {
    return useQuery({
        queryKey: ["user", id],
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/users/${id}`, {
                signal,
            });

            const user = data;
            if (!user) return null;

            return user;
        },
        staleTime: 1 * 60 * 60 * 1000, // 1h
    });
}

export function useUserWishlist(id: string) {
    return useQuery({
        queryKey: ["user", id, "wishlist"],
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/users/${id}/wishlist`, {
                signal,
            });

            const userWishlist = data;
            if (!userWishlist) return null;

            return userWishlist;
        },
    });
}

export function useUserFollowings(id: string) {
    return useQuery({
        queryKey: ["user", id, "followings"],
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/users/${id}/followings`, {
                signal,
            });
            const userFollowings = data;
            if (!userFollowings) return null;
            return userFollowings;
        },
    });
}

export function useUserFollowers(id: string) {
    return useQuery({
        queryKey: ["user", id, "followers"],  
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/users/${id}/followers`, {
                signal,
            });
            const userFollowers = data;
            if (!userFollowers) return null;
            return userFollowers;
        }
    });
}

export function useUserReviewcount(id: string) {
    return useQuery({
        queryKey: ["user", id, "reviews"],  
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/users/${id}/reviews`, {
                signal,
            });
            const userReviewcount = data;
            if (!userReviewcount) return null;
            return userReviewcount;
        }
    });
}

export function useUserFollowCheck(id: string) {
    return useQuery({
        queryKey: ["user", id, "follow-check"],  
        queryFn: async ({ signal }) => {
            const { data } = await api.get(`/users/${id}/follow-check`, {
                signal,
            });
            const useFollowcheck = data;
            if (!useFollowcheck) return null;
            return useFollowcheck;
        }
    });
}