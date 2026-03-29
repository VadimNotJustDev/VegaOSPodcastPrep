import { enableScreens, enableFreeze } from '@amazon-devices/react-native-screens';
import { NavigationContainer, DarkTheme } from '@amazon-devices/react-navigation__native';
import { createNativeStackNavigator } from '@amazon-devices/react-navigation__native-stack';
import TrendingScreen from './screens/TrendingScreen';
import PodcastDetailScreen from './screens/PodcastDetailScreen';

enableScreens();
enableFreeze();

const Stack = createNativeStackNavigator();

export const App = () => {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator
        screenOptions={{
          // headerShown: false,
        }}
      >
        <Stack.Screen name="Trending" component={TrendingScreen} />
        <Stack.Screen name="PodcastDetail" component={PodcastDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
