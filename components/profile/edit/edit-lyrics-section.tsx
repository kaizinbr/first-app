import TextDefault from "@/components/core/text-core";
import EditProfileCard from "@/components/profile/edit/edit-profile-card";
import LyricsModal from "@/components/profile/edit/lyrics-modal";
import LyricsCard from "@/components/profile/lyrics-card";
import { Dispatch, SetStateAction, useState } from "react";

export interface SavedLyrics {
    trackId: string;
    trackName: string;
    artistNames: string;
    albumArt: string;
    lines: { startTimeMs: string; words: string }[];
    selectedIndexes: number[];
    color: string;
}

interface EditLyricsSectionProps {
    lyrics: SavedLyrics | null;
    setLyrics: Dispatch<SetStateAction<SavedLyrics | null>>;
}

export default function EditLyricsSection({
    lyrics,
    setLyrics,
}: EditLyricsSectionProps) {
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <EditProfileCard title="Letras" onPress={() => setShowModal(true)}>
                {lyrics ? (
                    <LyricsCard saved={lyrics} setLyrics={setLyrics} />
                ) : (
                    <TextDefault style={{ color: "#555" }}>
                        Adicione suas letras favoritas!
                    </TextDefault>
                )}
            </EditProfileCard>

            <LyricsModal
                visible={showModal}
                savedLyrics={lyrics}
                onConfirm={(saved) => {
                    setLyrics(saved);
                    setShowModal(false);
                }}
                onCancel={() => setShowModal(false)}
            />
        </>
    );
}