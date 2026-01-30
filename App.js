import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <NavigationContainer>
      <AppNavigator isDark={isDark} setIsDark={setIsDark} />
    </NavigationContainer>
  );
}
