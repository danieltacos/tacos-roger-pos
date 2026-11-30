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

// Pide confirmación antes de una acción destructiva. Llama onConfirm si el usuario acepta.
export const confirmAction = ({ title, message, confirmLabel = 'Eliminar', onConfirm }) => {
  if (Platform.OS === 'web') {
    if (globalThis.confirm?.(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: confirmLabel, style: 'destructive', onPress: onConfirm },
  ]);
};
