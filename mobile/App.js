import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './screens/Home';
import Listing from './screens/Listing';
import Checkout from './screens/Checkout';
import Escrow from './screens/Escrow';
import Redeem from './screens/Redeem';

const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Listing" component={Listing} />
        <Stack.Screen name="Checkout" component={Checkout} />
        <Stack.Screen name="Escrow" component={Escrow} />
        <Stack.Screen name="Redeem" component={Redeem} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
