import TextDefault from "@/components/core/text-core";

function Title({ children }: { children: string }) {
    return (
        <TextDefault style={{ color: "#eee", fontSize: 16 }}>
            {children}
        </TextDefault>
    );
}

/** Nome amigável de cada grupo de cache. Grupo sem caso aqui aparece com o nome da chave. */
export default function CacheGroupTitle({ name }: { name: string }) {
    if (name === "images") return <Title>Imagens</Title>;
    if (name === "reviews") return <Title>Avaliações</Title>;
    if (name === "lastfm") return <Title>Last.fm</Title>;
    if (name === "lastfm-playing") return <Title>Last.fm (ouvindo agora)</Title>;
    if (name === "album-color") return <Title>Cores dos álbuns</Title>;
    return <Title>{name}</Title>;
}