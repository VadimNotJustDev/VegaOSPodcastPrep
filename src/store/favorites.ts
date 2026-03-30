import { MMKV, useMMKVString } from '@amazon-devices/react-native-mmkv';
import { useCallback, useMemo } from 'react';
import { Feed } from '@/types';

const storage = new MMKV();
const FAVORITES_KEY = 'favorite_podcasts';

function getFavorites(): Feed[] {
    const raw = storage.getString(FAVORITES_KEY);
    if (!raw) return [];
    try {
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

function saveFavorites(favorites: Feed[]) {
    storage.set(FAVORITES_KEY, JSON.stringify(favorites));
}

export function addFavorite(podcast: Feed) {
    const favorites = getFavorites();
    if (!favorites.some((f) => f.id === podcast.id)) {
        saveFavorites([podcast, ...favorites]);
    }
}

export function removeFavorite(podcastId: number) {
    const favorites = getFavorites();
    saveFavorites(favorites.filter((f) => f.id !== podcastId));
}

export function isFavorite(podcastId: number): boolean {
    return getFavorites().some((f) => f.id === podcastId);
}

export function useFavorites() {
    // useMMKVString re-renders when the key changes
    const [raw] = useMMKVString(FAVORITES_KEY);

    const favorites = useMemo<Feed[]>(() => {
        if (!raw) return [];
        try {
            return JSON.parse(raw);
        } catch {
            return [];
        }
    }, [raw]);

    const toggle = useCallback((podcast: Feed) => {
        if (favorites.some((f) => f.id === podcast.id)) {
            removeFavorite(podcast.id);
        } else {
            addFavorite(podcast);
        }
    }, [favorites]);

    const checkIsFavorite = useCallback((podcastId: number) => {
        return favorites.some((f) => f.id === podcastId);
    }, [favorites]);

    return { favorites, toggle, isFavorite: checkIsFavorite };
}
