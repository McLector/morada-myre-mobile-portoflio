import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen/HomeScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator({ isDark, setIsDark }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home">
        {() => <HomeScreen isDark={isDark} setIsDark={setIsDark} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
