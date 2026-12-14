import React from 'react';
import {StyleSheet} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {I18nProvider} from './src/i18n/I18nContext';
import {AppStateProvider, useAppState} from './src/state/AppStateContext';
import {ThemeProvider} from './src/theme/ThemeContext';
import {AppNavigator} from './src/navigation/AppNavigator';

function ThemedRoot() {
  const {config} = useAppState();
  return (
    <ThemeProvider rawTheme={config.theme}>
      <AppNavigator />
    </ThemeProvider>
  );
}

export function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <I18nProvider>
          <AppStateProvider>
            <ThemedRoot />
          </AppStateProvider>
        </I18nProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

export default App;

