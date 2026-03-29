import { useCallback } from "react";
import { Text, View } from "react-native";
import trendingData from '../data/trending.json';
import { PodcastCard } from "../components/PodcastCard";
import { Carousel, getSelectedItemOffset } from '@amazon-devices/vega-carousel';

const items = trendingData.feeds;

export default function TrendingScreen() {
    const getItem = useCallback((index: number) => {
        return index >= 0 && index < items.length ? items[index] : undefined;
    }, []);

    const getItemCount = useCallback(() => items.length, []);

    const focusedItemScaleFactor = 1.0;
    const getSelectedItemOffset = (info: any) => {
        return {
            width: focusedItemScaleFactor,
            height: focusedItemScaleFactor
        };
    };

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