import { ErrorBoundaryProps, useLocalSearchParams } from "expo-router";

import ProfileScreen from "@/components/profile/profile-screen";
import ProfileError from "@/components/profile/profile-error";
import { authClient } from "@/lib/auth-client";
import { useUser } from "@/lib/queries/user";

export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
    return (
        <ProfileError
            itsUser={false}
            onRetry={() => {
                retry();
            }}
        />
    );
}

export default function UserProfilePage() {
    const params = useLocalSearchParams<{ id?: string | string[] }>();
    const id = Array.isArray(params.id) ? params.id[0] : params.id;

    const { data: session } = authClient.useSession();
    const { data, isError, refetch } = useUser(id as string);

    const itsMe = !!data?.id && data.id === session?.user?.id;

    return (
        <ProfileScreen
            data={id ? data : undefined}
            isError={!id || isError}
            onRetry={() => {
                refetch();
            }}
            itsUser={itsMe}
        />
    );
}
