import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

import { Buildstrap } from 'react-native-buildstrap';
import HomeScreen from './Screens/HomeScreen';
import { enableScreens } from 'react-native-screens';
import SensorDHTScreen from './Screens/SensorDHTScreen';

enableScreens()

export default function App() {

const Tab = createBottomTabNavigator()

  return (
   <Buildstrap>
    <NavigationContainer>
      <Tab.Navigator screenOptions={{headerShown:false}}>
        <Tab.Screen name='Home' component={HomeScreen}/>
      <Tab.Screen name='senson' component={SensorDHTScreen}/>
      </Tab.Navigator>
    </NavigationContainer>
   </Buildstrap>
  );
}


