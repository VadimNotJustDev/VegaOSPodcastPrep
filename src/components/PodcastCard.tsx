import { View, Text, Image, Pressable, StyleSheet } from 'react-native'
import { useNavigation } from '@amazon-devices/react-navigation__native'
import { Feed } from '@/types'

interface PodcastCardProps {
    podcast: Feed
}

export function PodcastCard({ podcast }: PodcastCardProps) {
    const navigation = useNavigation<any>();

    return (
        <Pressable
            style={styles.container}
            onPress={() => navigation.navigate('PodcastDetail', { podcast })}
        >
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
