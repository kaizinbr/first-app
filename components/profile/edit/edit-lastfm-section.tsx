import TextDefault from "@/components/core/text-core";
import EditProfileCard from "@/components/profile/edit/edit-profile-card";
import LastFmCard from "@/components/profile/edit/lastfm-card";
import LastFmModal from "@/components/profile/edit/lastfm-modal";
import { LastFmProfile } from "@/components/profile/edit/lastfm-card";
import { useState, useEffect } from "react";
import api from "@/lib/api";

interface EditLastFmSectionProps {
    profile: LastFmProfile | null;
    setProfile: (profile: LastFmProfile | null) => void;
}

export default function EditLastFmSection({
    profile,
    setProfile,
}: EditLastFmSectionProps) {
    console.log("EditLastFmSection profile:", profile);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        const fetchLastFmProfile = async () => {
            try {
                const response = await api.get("/lastfm/profile", {
                    params: { username: profile?.name },
                });

                const profileRes = response.data as LastFmProfile;
                if (!profileRes?.name) {
                    return;
                }

                setProfile({
                    realname: profileRes.realname,
                    name: profileRes.name ?? null,
                    avatar_url: profileRes.avatar_url ?? null,
                    playcount: profileRes.playcount ?? null,
                    country: profileRes.country ?? null,
                    registered: profileRes.registered ?? null,
                });
            } catch (err: any) {}
        };

        if (profile?.name) {
            fetchLastFmProfile();
        }
    }, []);

    return (
        <>
            <EditProfileCard title="Last.fm" onPress={() => setShowModal(true)}>
                {profile ? (
                    <LastFmCard
                        profile={profile}
                        onRemove={() => setProfile(null)}
                    />
                ) : (
                    <TextDefault style={{ color: "#555" }}>
                        Conecte seu Last.fm!
                    </TextDefault>
                )}
            </EditProfileCard>

            <LastFmModal
                visible={showModal}
                onConfirm={(confirmed) => {
                    setProfile(confirmed);
                    setShowModal(false);
                }}
                onCancel={() => setShowModal(false)}
            />
        </>
    );
}
