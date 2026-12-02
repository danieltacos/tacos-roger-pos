import { Alert, Platform } from 'react-native';

// En web, Alert.alert no hace nada: usamos los diálogos del navegador.
const isWeb = Platform.OS === 'web';

// Mensaje informativo con un solo botón.
export const notify = (title, message = '') => {
  if (isWeb) {
    globalThis.alert?.(message ? `${title}\n\n${message}` : title);
  } else {
    Alert.alert(title, message);
  }
};

// Aviso para acciones que todavía no tienen lógica real.
export const comingSoon = (what = 'Esta función') =>
  notify('Próximamente', `${what} estará disponible pronto.`);

/**
 * Pide confirmación antes de una acción. Llama onConfirm si el usuario acepta.
 * destructive: muestra el botón en rojo (iOS) para acciones como eliminar.
 */
export const confirmAction = ({ title, message, confirmLabel = 'Eliminar', destructive = true, onConfirm }) => {
  if (isWeb) {
    if (globalThis.confirm?.(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: confirmLabel, style: destructive ? 'destructive' : 'default', onPress: onConfirm },
  ]);
};
