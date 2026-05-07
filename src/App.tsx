import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './navigation/AppNavigator';

const App = () => {
  return (
    <SafeAreaProvider style={{ flex: 1, backgroundColor: 'red' }}>
      <AppNavigator />
    </SafeAreaProvider>
  );
};

export default App;
