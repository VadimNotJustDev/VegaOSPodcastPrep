import { enableScreens, enableFreeze } from '@amazon-devices/react-native-screens';
import { NavigationContainer } from '@amazon-devices/react-navigation__native';
import { createNativeStackNavigator } from '@amazon-devices/react-navigation__native-stack';
import TrendingScreen from './screens/TrendingScreen';

enableScreens();
enableFreeze();

const Stack = createNativeStackNavigator();

export const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          // headerShown: false,
        }}
      >
        <Stack.Screen name="Trending" component={TrendingScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
