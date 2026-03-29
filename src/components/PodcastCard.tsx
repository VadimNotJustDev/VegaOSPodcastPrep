import { View, Text, Image, Pressable, StyleSheet } from 'react-native'
import { Feed } from '@/types'

interface PodcastCardProps {
    podcast: Feed
}

export function PodcastCard({ podcast }: PodcastCardProps) {
    return (
        // <Link href={`/home/${podcast.id}`} asChild>
        <Pressable style={styles.container}>
            <Image
                style={styles.image}
                source={{ uri: podcast.artwork || podcast.image }}
            />
            <View>
                <Text style={styles.title} numberOfLines={2}>
                    {podcast.title}
                </Text>
                <Text style={styles.author} numberOfLines={1}>
                    {podcast.author}
                </Text>
            </View>
        </Pressable>
        // </Link>
    )
}

const styles = StyleSheet.create({
    container: {
        gap: 8,
    },
    image: {
        width: '100%',
        aspectRatio: 1,
        borderRadius: 16,
    },
    title: {
        fontSize: 12,
        fontWeight: '500',
    },
    author: {
        fontSize: 12,
        color: '#9ca3af',
    },
})
