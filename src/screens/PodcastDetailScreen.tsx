import { View, Text, Image, StyleSheet } from 'react-native';
import { Feed } from '@/types';

export default function PodcastDetailScreen({ route }: any) {
    const podcast: Feed = route.params.podcast;

    return (
        <View style={styles.container}>
            <Image
                style={styles.artwork}
                source={{ uri: podcast.artwork || podcast.image }}
            />
            <View style={styles.info}>
                <Text style={styles.title}>{podcast.title}</Text>
                <Text style={styles.author}>{podcast.author}</Text>
                <Text style={styles.description} numberOfLines={5}>
                    {podcast.description}
                </Text>
                <Text style={styles.meta}>
                    {podcast.episodeCount} episodes · {podcast.language.toUpperCase()}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        padding: 40,
        gap: 32,
    },
    artwork: {
        width: 300,
        height: 300,
        borderRadius: 16,
    },
    info: {
        flex: 1,
        gap: 12,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#ffffff',
    },
    author: {
        fontSize: 20,
        color: '#9ca3af',
    },
    description: {
        fontSize: 16,
        color: '#d1d5db',
        lineHeight: 24,
    },
    meta: {
        fontSize: 14,
        color: '#6b7280',
    },
});
