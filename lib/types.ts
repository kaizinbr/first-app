// Tipos básicos reutilizáveis
export interface ExternalUrls {
    spotify: string;
}

export interface Image {
    height?: number;
    width?: number;
    url: string;
}

export interface Href {
    href: string | null;
}

// Artists
export interface Artist {
    external_urls: ExternalUrls;
    href: string;
    id: string;
    name: string;
    type: string;
    uri: string;
    images: Image[];
}

export interface ArtistDetail extends Artist {
    followers?: Href & { total: number };
    genres?: string[];
    popularity?: number;
}
export interface LastfmArtistInfo {
    name: string;
    mbid: string;
    url: string;
    image: Array<{
        "#text": string;
        size: string;
    }>;
    streamable: string;
    ontour: any[];
    stats: {
        listeners: string;
        playcount: string;
    };
    similar: {
        artist: Array<{
            name: string;
            url: string;
            image: Array<{
                "#text": string;
                size: string;   
            }>;
        }>;
    };
    tags: {
        tag: Array<{
            name: string;
            url: string;
        }>;
    };
    bio: {
        links: {
            link: {
                "#text": string;
                rel: string;
                href: string;
            };
        };
        published: string;
        summary: string;
        content: string;
    };
}

export interface ArtistResponse extends Artist {
    followers?: Href & { total: number };
    genres?: string[];
    popularity?: number;
    type: string;
    uri: string;
    lastfmData: LastfmArtistInfo | null;
}

export interface LastfmAlbumInfo {
    name: string;
    artist: string;
    mbid: string;
    wiki: {
        published: string;
        summary: string;
        content: string;
    };
    url: string;
    image: Array<{
        "#text": string;
        size: string;
    }>;
    listeners: string;
    playcount: string;

}

export interface Album {
    album_type: string;
    artists: Artist[];
    available_markets: string[];
    external_urls: ExternalUrls;
    href: string;
    id: string;
    images: Image[];
    is_playable: boolean;
    name: string;
    release_date: string;
    release_date_precision: string;
    total_tracks: number;
    type: string;
    uri: string;
    tracks: {
        href: string;
        items: Track[];
        limit: number;
        next: string | null;
        offset: number;
        previous: string | null;
        total: number;
    };
    label?: string; 
    lastfmData?: LastfmAlbumInfo | null;
}

// Track
export interface ExternalIds {
    isrc: string;
}

export interface Track {
    album: Album;
    artists: Artist[];
    available_markets: string[];
    disc_number: number;
    duration_ms: number;
    explicit: boolean;
    external_ids: ExternalIds;
    external_urls: ExternalUrls;
    href: string;
    id: string;
    is_local: boolean;
    is_playable: boolean;
    name: string;
    popularity: number;
    preview_url: string | null;
    track_number: number;
    type: string;
    uri: string;
}

// Search Results
export interface SearchPagination {
    href: string;
    limit: number;
    next: string | null;
    offset: number;
    previous: string | null;
    total: number;
    items: any[];
}

export interface TracksResult extends SearchPagination {
    items: Track[];
}

export interface ArtistsResult extends SearchPagination {
    items: ArtistDetail[];
}

export interface albunsResult extends SearchPagination {
    items: Album[];
}

// User
export interface Favorite {
    albuns: Album[];
    artists: ArtistDetail[];
}

export interface UserAlbum {
    id: string;
    src: string;
    title: string;
    artist: string;
}

export interface UserArtist {
    id: string;
    src: string;
    name: string;
}

interface SavedLyrics {
    trackId: string;
    trackName: string;
    artistNames: string;
    albumArt: string;
    lines: { startTimeMs: string; words: string }[]; // todas as linhas
    selectedIndexes: number[];
    color: string;
}

export interface UserProfile {
    id: string;
    username: string;
    name: string;
    lowername: string;
    bio: string;
    pronouns: string;
    site: string | null;
    color: string;
    created_at: string;
    public: boolean;
    favorites: Favorite[];
    verified: boolean;
    avatar_url: string;
    banner_url: string | null;
    albuns: UserAlbum[];
    artists: UserArtist[];
    location: string | null;
    lyrics: SavedLyrics | [];
    lastfm_username: string | null;
}

export interface Review {
    id: string;
    ratings: Rating[];
    review: string;
    total: string;
    manual: boolean;
    shorten: string;
    content: Record<string, unknown>;
    html: string;
    published: boolean;
    created_at: Date;
    updated_at: Date;
    album_id: string;
    user_id: string;
    Profile: UserProfile;
    likesCount: number; // campo adicional para contagem de likes
    commentsCount: number; // campo adicional para contagem de comentários
    album?: Album; // campo adicional para armazenar os dados do álbum
    Like?: {
        id: string;
        user_profile: string;
        ratingId: string;
        inserted_at: string;
        updated_at: string;
    }[]; // campo adicional para armazenar os likes do review
}

export interface ReviewWithAlbum extends Review {
    album: Album;
}

export interface Rating {
    id: string;
    value: number;
    favorite: boolean;
    comment: string;
    skip: boolean;
}

// Response principal
export interface SearchResponse {
    tracks: TracksResult;
    artists: ArtistsResult;
    albums: albunsResult;
    users: UserProfile[];
    reviews: Review[];
}

export interface Palette {
    dominant: string;
    vibrant: string;
    darkVibrant: string;
    lightVibrant: string;
    muted: string;
    darkMuted: string;
    lightMuted: string;
}

export interface Asset {
    assetId: null | string;
    base64: null | string;
    duration: null | number;
    exif: null | object;
    fileName: string;
    fileSize: number;
    height: number;
    mimeType: string;
    rotation: null | number;
    type: string;
    uri: string;
    width: number;
}

export interface Favorite {
    id: string;
    src: string;
    name: string;
}

export interface SpotifyAlbum {
    album_type: string;
    total_tracks: number;
    available_markets: string[];
    external_urls: {
        spotify: string;
    };
    href: string;
    id: string;
    images: Array<{
        url: string;
        height: number;
        width: number;
    }>;
    name: string;
    release_date: string;
    release_date_precision: string;
    type: string;
    uri: string;
    artists: {
        id: string;
        name: string;
    }[];
    tracks: Record<string, unknown>;
    copyrights: unknown[];
    external_ids: {
        upc: string;
    };
    genres: string[];
    label: string;
    popularity: number;
}

interface CommentProfile {
    id: string;
    username: string;
    name: string;
    avatar_url: string;
    verified: boolean;
}

interface CommentCount {
    other_Comment: number;
    CommentLike: number;
}

export interface Comment {
    id: string;
    body: string;
    authorId: string;
    ratingId: string;
    parentId: null | string;
    created_at: string;
    updated_at: string;
    Profile: UserProfile;
    _count: CommentCount;
}

export type HeaderConfig = {
    heightExpanded: number;
    heightCollapsed: number;
};

import { RefObject } from "react";
import { FlatList } from "react-native";
import { SharedValue } from "react-native-reanimated";

export type ScrollPair = {
    list: RefObject<FlatList | null>;
    position: SharedValue<number>;
};

export interface ProfileNotificationSenderProfile {
    id: string;
    username: string;
    name: string;
    avatar_url: string;
    verified: boolean;
}

export interface Notification {
    id: string;
    ratingId: string | null;
    type: "follow" | "like" | "comment" | "reply";
    seen: boolean;
    created_at: string;
    sender_id: string;
    user_id: string;
    Profile_Notification_sender_idToProfile: ProfileNotificationSenderProfile;
    Rating: Review | null;
}

interface HSL {
    h: number;
    l: number;
    s: number;
}

interface OKLCH {
    c: number;
    h: number;
    l: number;
}

interface Contrast {
    black: number;
    foreground: string;
    white: number;
}

interface ColorData {
    b: number;
    contrast: Contrast;
    g: number;
    hex: string;
    hsl: HSL;
    isDark: boolean;
    isLight: boolean;
    oklch: OKLCH;
    population: number;
    proportion: number;
    r: number;
    textColor: string;
}

export type ColorPalette = ColorData[];


export interface Session {
    id: string;
    token: string;
    userId: string;
    expiresAt: string | Date;
    ipAddress?: string | null | undefined;
    userAgent?: string | null | undefined;
    createdAt: string | Date;
}