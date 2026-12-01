import TextDefault from "@/components/core/text-core";
import EditProfileCard from "@/components/profile/edit/edit-profile-card";
import type { UsernameValidation } from "@/hooks/use-username-validation";
import { StyleSheet, TextInput, TextInputProps } from "react-native";

export interface ProfileFormValues {
    name: string;
    username: string;
    pronouns: string;
    bio: string;
    site: string;
}

interface EditProfileFieldsProps {
    values: ProfileFormValues;
    onChange: (field: keyof ProfileFormValues, value: string) => void;
    usernameValidation: UsernameValidation;
}

function LabeledInput({
    label,
    style,
    ...inputProps
}: TextInputProps & { label: string }) {
    return (
        <>
            <TextDefault style={styles.label}>{label}</TextDefault>
            <TextInput
                style={[styles.input, style]}
                placeholderTextColor="#555"
                {...inputProps}
            />
        </>
    );
}

export default function EditProfileFields({
    values,
    onChange,
    usernameValidation,
}: EditProfileFieldsProps) {
    return (
        <EditProfileCard>
            <TextDefault style={styles.headTitle}>Perfil</TextDefault>

            <LabeledInput
                label="Nome"
                placeholder="Nome"
                value={values.name}
                onChangeText={(text) => onChange("name", text)}
                maxLength={24}
            />

            <LabeledInput
                label="Username"
                placeholder="Username"
                style={{ marginBottom: 4 }}
                value={values.username}
                onChangeText={(text) => onChange("username", text)}
                maxLength={24}
            />
            {usernameValidation.message ? (
                <TextDefault
                    style={{
                        color:
                            usernameValidation.status === "error"
                                ? "#ff6b6b"
                                : "#4ade80",
                        marginBottom: 12,
                    }}
                >
                    {usernameValidation.message}
                </TextDefault>
            ) : null}

            <LabeledInput
                label="Pronomes"
                placeholder="Pronomes (ex: ele/lo, ela/la, elu/les)"
                value={values.pronouns}
                onChangeText={(text) => onChange("pronouns", text)}
            />

            <LabeledInput
                label="Bio"
                placeholder="Bio"
                style={{ height: 164, textAlignVertical: "top" }}
                value={values.bio}
                onChangeText={(text) => onChange("bio", text)}
                maxLength={200}
                multiline
            />

            <LabeledInput
                label="Site"
                placeholder="Site"
                style={{ marginBottom: 0 }}
                value={values.site}
                onChangeText={(text) => onChange("site", text)}
            />
        </EditProfileCard>
    );
}

const styles = StyleSheet.create({
    headTitle: {
        color: "#eee",
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 12,
    },
    label: {
        color: "#989898",
        fontSize: 14,
        fontWeight: "bold",
        marginBottom: 8,
    },
    input: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        fontSize: 16,
        padding: 12,
        borderRadius: 12,
        color: "#eee",
        backgroundColor: "#2b2c2d",
        marginBottom: 12,
        fontFamily: "Walsheim",
    },
});