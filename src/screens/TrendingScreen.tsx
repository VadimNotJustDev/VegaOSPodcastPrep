import { View, FlatList } from "react-native";
import trendingData from '../data/trending.json';
import { PodcastCard } from "../components/PodcastCard";
import { Carousel } from '@amazon-devices/vega-carousel';


const items = trendingData.feeds;

export default function TrendingScreen() {
    return (
        <View>
            <FlatList
                data={items}
                renderItem={({ item }) => <View style={{ width: 200, height: 200 }}>
                    <PodcastCard podcast={item} />
                </View>}
            />



        </View>
    )
}