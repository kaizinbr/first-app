import { ErrorBoundaryProps } from "expo-router";

import ProfileScreen from "@/components/profile/profile-screen";
import ProfileError from "@/components/profile/profile-error";
import { useCurrentUser } from "@/lib/queries/current-user-profile";

export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
    return (
        <ProfileError
            itsUser={true}
            onRetry={() => {
                retry();
            }}
        />
    );
}

export default function CurrentUser() {
    const { data, isError, refetch } = useCurrentUser();

    return (
        <ProfileScreen
            data={data}
            isError={isError}
            onRetry={() => {
                refetch();
            }}
            itsUser={true}
        />
    );
}