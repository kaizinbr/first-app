import { View } from "react-native";

import { UserProfile } from "@/lib/types";
import ProfileTabs from "@/components/profile/profile-tabs";
import ProfileSkeleton from "@/components/profile/profile-skeleton";
import ProfileError from "@/components/profile/profile-error";

export default function ProfileScreen({
    data,
    isError,
    onRetry,
    itsUser = false,
}: {
    data?: UserProfile;
    isError: boolean;
    onRetry?: () => void;
    itsUser?: boolean;
}) {
    return (
        <View style={{ flex: 1, backgroundColor: "#161718" }}>
            {data ? (
                <ProfileTabs data={data} itsUser={itsUser} />
            ) : isError ? (
                <ProfileError itsUser={itsUser} onRetry={onRetry} />
            ) : (
                <ProfileSkeleton itsUser={itsUser} />
            )}
        </View>
    );
}