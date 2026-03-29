import { useCallback, useState } from 'react';
import { View, Text, TextInput, ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { Carousel } from '@amazon-devices/vega-carousel';
import { PodcastCard } from '../components/PodcastCard';
import { searchPodcasts } from '../api/podcastIndex';
import { Feed } from '@/types';

export default function SearchScreen() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Feed[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = useCallback(() => {
        const trimmed = query.trim();
        if (!trimmed) return;

        setLoading(true);
        setSearched(true);
        searchPodcasts(trimmed)
            .then((data) => setResults(data.feeds || []))
            .catch((e) => console.error('Search failed:', e))
            .finally(() => setLoading(false));
    }, [query]);

    const getItem = useCallback((index: number) => {
        return index >= 0 && index < results.length ? results[index] : undefined;
    }, [results]);

    const getItemCount = useCallback(() => results.length, [results]);

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Search</Text>
            <View style={styles.searchRow}>
                <TextInput
                    style={styles.input}
                    value={query}
                    onChangeText={setQuery}
                    onSubmitEditing={handleSearch}
                    placeholder="Search podcasts..."
                    placeholderTextColor="#6b7280"
                    returnKeyType="search"
                    auxOptions="title:Search Podcasts"
                />
                <Pressable style={styles.searchButton} onPress={handleSearch}>
                    <Text style={styles.searchButtonText}>Search</Text>
                </Pressable>
            </View>

            {loading && (
                <ActivityIndicator size="large" color="#ffffff" style={{ marginTop: 40 }} />
            )}

            {!loading && searched && results.length === 0 && (
                <Text style={styles.emptyText}>No podcasts found</Text>
            )}

            {!loading && results.length > 0 && (
                <Carousel
                    dataAdapter={{
                        getItem,
                        getItemCount,
                        getItemKey: (info) => `${info.index}-${info.item.id}`,
                        notifyDataError: () => false,
                    }}
                    renderItem={({ item }) => (
                        <View style={{ width: 300, height: 350 }}>
                            <PodcastCard podcast={item} />
                        </View>
                    )}
                    orientation="horizontal"
                    selectionStrategy="natural"
                    containerStyle={{ height: 350 }}
                    itemStyle={{
                        itemPadding: 16,
                        pressedItemScaleFactor: 0.9,
                    }}
                    selectionBorder={{
                        borderStrategy: 'outset',
                        borderColor: '#ffffff',
                        borderWidth: 3,
                        borderRadius: 16,
                    }}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 40,
        gap: 24,
    },
    heading: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#ffffff',
    },
    searchRow: {
        flexDirection: 'row',
        gap: 16,
        alignItems: 'center',
    },
    input: {
        flex: 1,
        height: 56,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
        paddingHorizontal: 20,
        fontSize: 20,
        color: '#ffffff',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    searchButton: {
        height: 56,
        paddingHorizontal: 32,
        backgroundColor: '#e50914',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchButtonText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#ffffff',
    },
    emptyText: {
        fontSize: 18,
        color: '#6b7280',
        textAlign: 'center',
        marginTop: 40,
    },
});
