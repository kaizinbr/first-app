import { useCallback, useState } from "react";
import { useQueryClient, type QueryKey } from "@tanstack/react-query";
import { persister, storage } from "@/lib/cache";

export type CacheGroup = { key: string; queries: number; bytes: number };

export function useCacheManager() {
    const queryClient = useQueryClient();
    const [groups, setGroups] = useState<CacheGroup[]>([]);
    const [diskBytes, setDiskBytes] = useState(0);

    const measure = useCallback(() => {
        const totals = new Map<string, CacheGroup>();
        for (const query of queryClient.getQueryCache().getAll()) {
            if (query.state.data === undefined) continue;
            const key = String(query.queryKey[0]);
            const group = totals.get(key) ?? { key, queries: 0, bytes: 0 };
            group.queries += 1;
            group.bytes += JSON.stringify(query.state.data).length;
            totals.set(key, group);
        }
        setGroups([...totals.values()].sort((a, b) => b.bytes - a.bytes));
        setDiskBytes(storage.byteSize);
    }, [queryClient]);

    const clear = useCallback(
        (queryKey?: QueryKey) => {
            queryClient.removeQueries({ queryKey, type: "inactive" });
            queryClient.resetQueries({ queryKey, type: "active" });
            measure();
        },
        [queryClient, measure],
    );

    const clearAll = useCallback(async () => {
        clear();
        await persister.removeClient();
        storage.trim();
        measure();
    }, [clear, measure]);

    return { groups, diskBytes, measure, clear, clearAll };
}

export async function limparCache() {
    const queryClient = useQueryClient();

    await queryClient.cancelQueries();
    queryClient.clear();
    await persister.removeClient();
    
    storage.clearAll();
}
