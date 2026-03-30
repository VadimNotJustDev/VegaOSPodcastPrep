import { useCallback, useEffect, useState } from "react";
import { Text, View, ScrollView, ActivityIndicator, Pressable, StyleSheet } from "react-native";
import { useNavigation } from '@amazon-devices/react-navigation__native';
import { PodcastCard } from "../components/PodcastCard";
import { Carousel } from '@amazon-devices/vega-carousel';
import { fetchTrending } from '../api/podcastIndex';
import { useFavorites } from '../store/favorites';
import { Feed } from '@/types';

export default function TrendingScreen() {
    const navigation = useNavigation<any>();
    const [items, setItems] = useState<Feed[]>([]);
    const [loading, setLoading] = useState(true);
    const { favorites } = useFavorites();

    useEffect(() => {
        fetchTrending()
            .then((data) => setItems(data.feeds))
            .catch((e) => console.error('Failed to fetch trending:', e))
            .finally(() => setLoading(false));
    }, []);

    const getItem = useCallback((index: number) => {
        return index >= 0 && index < items.length ? items[index] : undefined;
    }, [items]);

    const getItemCount = useCallback(() => items.length, [items]);

    const getFavItem = useCallback((index: number) => {
        return index >= 0 && index < favorites.length ? favorites[index] : undefined;
    }, [favorites]);

    const getFavItemCount = useCallback(() => favorites.length, [favorites]);

    const focusedItemScaleFactor = 1.0;
    const getSelectedItemOffset = (info: any) => {
        return {
            width: focusedItemScaleFactor,
            height: focusedItemScaleFactor
        };
    };

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#ffffff" />
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={{ padding: 40, gap: 20 }}>
            <View style={styles.header}>
                <Text style={styles.heading}>Trending</Text>
                <Pressable
                    style={styles.searchButton}
                    onPress={() => navigation.navigate('Search')}
                >
                    <Text style={styles.searchButtonText}>Search</Text>
                </Pressable>
            </View>

            {favorites.length > 0 && (
                <>
                    <Text style={styles.sectionTitle}>Favorites</Text>
                    <Carousel
                        dataAdapter={{
                            getItem: getFavItem,
                            getItemCount: getFavItemCount,
                            getItemKey: (info) => `fav-${info.index}-${info.item.id}`,
                            notifyDataError: () => false,
                        }}
                        renderItem={({ item }) => (
                            <View style={{ width: 250, height: 300 }}>
                                <PodcastCard podcast={item} />
                            </View>
                        )}
                        orientation="horizontal"
                        selectionStrategy="natural"
                        containerStyle={{ height: 300 }}
                        itemStyle={{
                            itemPadding: 16,
                            pressedItemScaleFactor: 0.9,
                        }}
                        selectionBorder={{
                            borderStrategy: 'outset',
                            borderColor: '#e50914',
                            borderWidth: 3,
                            borderRadius: 16,
                        }}
                    />
                </>
            )}

            <Text style={styles.sectionTitle}>Trending</Text>
            <Carousel
                dataAdapter={{
                    getItem,
                    getItemCount,
                    getItemKey: (info) => `${info.index}-${info.item.id}`,
                    notifyDataError: () => false,
                }}
                renderItem={({ item }) => (
                    <View style={{ width: 400, height: 400 }}>
                        <PodcastCard podcast={item} />
                    </View>
                )}
                orientation="horizontal"
                selectionStrategy="natural"
                containerStyle={{ height: 400 }}
                itemStyle={{
                    itemPadding: 20,
                    // itemPaddingOnSelection: 20,
                    selectedItemScaleFactor: focusedItemScaleFactor,
                    pressedItemScaleFactor: 0.9,
                    getSelectedItemOffset: getSelectedItemOffset
                }}
                selectionBorder={{
                    borderStrategy: 'outset',
                    borderColor: '#ffffff',
                    borderWidth: 3,
                    borderRadius: 16,
                }}
            />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    heading: {
        fontSize: 64,
        color: 'white',
        fontWeight: 'bold',
    },
    searchButton: {
        paddingHorizontal: 28,
        paddingVertical: 14,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    searchButtonText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#ffffff',
    },
    sectionTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#ffffff',
    },
});