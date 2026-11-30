import { Alert, Platform } from 'react-native';

// Aviso para acciones que todavía no tienen lógica real.
export const comingSoon = (what = 'Esta función') => {
  const message = `${what} estará disponible pronto.`;
  if (Platform.OS === 'web') {
    // Alert.alert no hace nada en web.
    globalThis.alert?.(message);
  } else {
    Alert.alert('Próximamente', message);
  }
};
