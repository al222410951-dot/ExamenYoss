import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import ApiScreen from '../screens/ApiGpsScreen';
import GpsScreen from '../screens/GpsScreen';

export type Item = {
  id: string;
  name: string;
  price: number;
  category: string;
};

export type RootStackParamList = {
  Home: undefined;
  Detail: { item: Item };
  Api: undefined;
  Gps: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Detalle' }} />
        <Stack.Screen name="Api" component={ApiScreen} options={{ title: 'API REST' }} />
        <Stack.Screen name="Gps" component={GpsScreen} options={{ title: 'GPS y Maps' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
