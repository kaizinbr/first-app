import api from "@/lib/api";
import { useEffect, useMemo, useState } from "react";

export interface UsernameValidation {
    status: "error" | "loading" | "success";
    message: string;
    canUpdate: boolean;
}

export function useUsernameValidation(
    username: string,
    currentLowername: string,
): UsernameValidation {
    const [usedUsernames, setUsedUsernames] = useState<Set<string>>(new Set());
    const [isLoading, setIsLoading] = useState(true);
    const [lookupError, setLookupError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        const fetchUsernames = async () => {
            try {
                setIsLoading(true);
                setLookupError(null);

                const response = await api.get("/users/usernames");
                const usernames = response.data?.usernames ?? [];
                const normalized = usernames
                    .map(
                        (item: { lowername?: string; username?: string }) =>
                            item.lowername || item.username?.toLowerCase(),
                    )
                    .filter((item: any): item is string => Boolean(item));

                if (!cancelled) setUsedUsernames(new Set(normalized));
            } catch (error) {
                console.error("Error fetching usernames:", error);
                if (!cancelled) {
                    setLookupError(
                        "Nao foi possivel validar a disponibilidade do username.",
                    );
                }
            } finally {
                if (!cancelled) setIsLoading(false);
            }
        };

        fetchUsernames();

        return () => {
            cancelled = true;
        };
    }, []);

    return useMemo<UsernameValidation>(() => {
        const trimmed = username.trim();

        if (trimmed.length > 24) {
            return {
                status: "error",
                message: "O username deve ter no máximo 24 caracteres.",
                canUpdate: false,
            };
        }

        if (trimmed.length <= 0) {
            return {
                status: "error",
                message: "O username não pode ser vazio.",
                canUpdate: false,
            };
        }

        if (trimmed.length <= 3) {
            return {
                status: "error",
                message: "O username deve ter pelo menos 4 caracteres.",
                canUpdate: false,
            };
        }

        if (trimmed.startsWith(".") || trimmed.startsWith("_")) {
            return {
                status: "error",
                message:
                    "O username nao pode começar com ponto (.) ou underscore (_).",
                canUpdate: false,
            };
        }

        if (trimmed.endsWith(".") || trimmed.endsWith("_")) {
            return {
                status: "error",
                message:
                    "O username nao pode terminar com ponto (.) ou underscore (_).",
                canUpdate: false,
            };
        }

        if (!/^[a-zA-Z0-9._]+$/.test(trimmed)) {
            return {
                status: "error",
                message:
                    "Use apenas letras, numeros, underscore (_) e ponto (.).",
                canUpdate: false,
            };
        }

        if (isLoading) {
            return {
                status: "loading",
                message: "Validando disponibilidade do username...",
                canUpdate: false,
            };
        }

        if (lookupError) {
            return { status: "error", message: lookupError, canUpdate: false };
        }

        const requestedLowername = trimmed.toLowerCase();
        const isCurrentUsername = requestedLowername === currentLowername;

        if (!isCurrentUsername && usedUsernames.has(requestedLowername)) {
            return {
                status: "error",
                message: "Esse username ja esta em uso.",
                canUpdate: false,
            };
        }

        return {
            status: "success",
            message: "Username disponivel.",
            canUpdate: true,
        };
    }, [username, currentLowername, usedUsernames, isLoading, lookupError]);
}