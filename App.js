import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';
import LoadingScreen from './src/components/LoadingScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider fallback={<LoadingScreen />}>
        <AppNavigator />
      </AppProvider>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
