import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootStack from './src/screens/RootStack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SignProvider } from './src/Contexts/SignContext';

function App() {
  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <NavigationContainer>
          <SignProvider>
            <RootStack />
          </SignProvider>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>

  );
}

export default App;
