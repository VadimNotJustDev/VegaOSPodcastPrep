import { useCallback, useEffect, useState } from 'react';
import { View, Text, Image, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@amazon-devices/react-navigation__native';
import { Carousel } from '@amazon-devices/vega-carousel';
import { Feed, Episode } from '@/types';
import { fetchEpisodesByFeedId } from '../api/podcastIndex';
import { useFavorites } from '../store/favorites';

function formatDuration(seconds: number | null): string {
    if (!seconds) return '';
    const mins = Math.floor(seconds / 60);
    return `${mins} min`;
}

export default function PodcastDetailScreen({ route }: any) {
    const navigation = useNavigation<any>();
    const podcast: Feed = route.params.podcast;
    const [episodes, setEpisodes] = useState<Episode[]>([]);
    const [loading, setLoading] = useState(true);
    const { toggle, isFavorite } = useFavorites();
    const favorited = isFavorite(podcast.id);

    useEffect(() => {
        fetchEpisodesByFeedId(String(podcast.id))
            .then((data) => setEpisodes(data.items))
            .catch((e) => console.error('Failed to fetch episodes:', e))
            .finally(() => setLoading(false));
    }, [podcast.id]);

    const getItem = useCallback((index: number) => {
        return index >= 0 && index < episodes.length ? episodes[index] : undefined;
    }, [episodes]);

    const getItemCount = useCallback(() => episodes.length, [episodes]);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Image
                    style={styles.artwork}
                    source={{ uri: podcast.artwork || podcast.image }}
                />
                <View style={styles.info}>
                    <Text style={styles.title}>{podcast.title}</Text>
                    <Text style={styles.author}>{podcast.author}</Text>
                    <Text style={styles.description} numberOfLines={3}>
                        {podcast.description}
                    </Text>
                    <Text style={styles.meta}>
                        {podcast.episodeCount} episodes · {podcast.language.toUpperCase()}
                    </Text>
                    <Pressable
                        style={[styles.favoriteButton, favorited && styles.favoriteButtonActive]}
                        onPress={() => toggle(podcast)}
                    >
                        <Text style={styles.favoriteButtonText}>
                            {favorited ? 'Remove from Favorites' : 'Add to Favorites'}
                        </Text>
                    </Pressable>
                </View>
            </View>
            <Text style={styles.sectionTitle}>Episodes</Text>
            {loading ? (
                <ActivityIndicator size="large" color="#ffffff" style={{ marginTop: 20 }} />
            ) : <Carousel
                dataAdapter={{
                    getItem,
                    getItemCount,
                    getItemKey: (info) => `${info.index}-${info.item.id}`,
                    notifyDataError: () => false,
                }}
                renderItem={({ item }: { item: Episode }) => (
                    <Pressable
                        style={styles.episodeRow}
                        onPress={() => navigation.navigate('Player', { episode: item })}
                    >
                        <View style={styles.episodeInfo}>
                            <Text style={styles.episodeTitle} numberOfLines={1}>
                                {item.title}
                            </Text>
                            <Text style={styles.episodeDate}>
                                {item.datePublishedPretty}
                                {item.duration ? ` · ${formatDuration(item.duration)}` : ''}
                            </Text>
                        </View>
                    </Pressable>
                )}
                orientation="vertical"
                selectionStrategy="natural"
                containerStyle={styles.carouselContainer}
                itemStyle={{ itemPadding: 4 }}
                selectionBorder={{
                    borderStrategy: 'outset',
                    borderColor: '#ffffff',
                    borderWidth: 2,
                    borderRadius: 8,
                }}
            />}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 40,
        gap: 24,
    },
    header: {
        flexDirection: 'row',
        gap: 32,
    },
    artwork: {
        width: 200,
        height: 200,
        borderRadius: 16,
    },
    info: {
        flex: 1,
        gap: 8,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#ffffff',
    },
    author: {
        fontSize: 18,
        color: '#9ca3af',
    },
    description: {
        fontSize: 14,
        color: '#d1d5db',
        lineHeight: 20,
    },
    meta: {
        fontSize: 14,
        color: '#6b7280',
    },
    favoriteButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 8,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        alignSelf: 'flex-start',
    },
    favoriteButtonActive: {
        backgroundColor: '#e50914',
        borderColor: '#e50914',
    },
    favoriteButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#ffffff',
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#ffffff',
    },
    carouselContainer: {
        flex: 1,
    },
    episodeRow: {
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    episodeInfo: {
        gap: 4,
    },
    episodeTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#ffffff',
    },
    episodeDate: {
        fontSize: 13,
        color: '#9ca3af',
    },
});
