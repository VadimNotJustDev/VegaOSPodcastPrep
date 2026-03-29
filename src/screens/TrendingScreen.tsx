import { useCallback, useEffect, useState } from "react";
import { Text, View, ActivityIndicator } from "react-native";
import { PodcastCard } from "../components/PodcastCard";
import { Carousel } from '@amazon-devices/vega-carousel';
import { fetchTrending } from '../api/podcastIndex';
import { Feed } from '@/types';

export default function TrendingScreen() {
    const [items, setItems] = useState<Feed[]>([]);
    const [loading, setLoading] = useState(true);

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
        <View style={{ padding: 40, gap: 20 }}>
            <Text style={{ fontSize: 64, color: 'white', fontWeight: 'bold' }}>Trending</Text>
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
        </View>
    )
}