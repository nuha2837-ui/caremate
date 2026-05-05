import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { useUserStore } from './src/store/userStore';

import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ScannerScreen } from './src/screens/ScannerScreen';
import { TriageChatScreen } from './src/screens/TriageChatScreen';

export default function App() {
  const { hasOnboarded } = useUserStore();
  const [currentScreen, setCurrentScreen] = useState('Home');

  if (!hasOnboarded) {
    return <OnboardingScreen />;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      {currentScreen === 'Home' && <HomeScreen onNavigate={setCurrentScreen} />}
      {/* 
        NOTE: Since ScannerScreen and TriageChatScreen don't natively take onBack 
        in our standalone code (they use simple left caret icons), 
        we simulate routing for this demo wrapper by passing an onBack prop dynamically 
        or assuming they use the navigation context if we wired up React Navigation.
        For this prototype, the internal CaretLeft buttons inside those screens 
        could be wired to trigger a state change, but to adhere exactly to the files built:
      */}
      {currentScreen === 'Scanner' && (
        <View style={{flex: 1}}>
           <View style={{position: 'absolute', top: 50, left: 20, zIndex: 100, padding: 10}}>
             {/* Back button overlay hack for demo routing without full navigation stack */}
             <Text onPress={() => setCurrentScreen('Home')} style={{color: 'blue'}}>← Back</Text>
           </View>
           <ScannerScreen />
        </View>
      )}
      {currentScreen === 'Triage' && (
        <View style={{flex: 1}}>
           <View style={{position: 'absolute', top: 50, left: 20, zIndex: 100, padding: 10}}>
             <Text onPress={() => setCurrentScreen('Home')} style={{color: 'blue'}}>← Back</Text>
           </View>
           <TriageChatScreen />
        </View>
      )}
    </View>
  );
}

// Removed inline import

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
