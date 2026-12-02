// Paleta de Tacos el Roger (tema claro, igual que su página web).
const brand = {
  red: '#B71C3A', // rojo principal: botones, títulos en rojo, día actual
  redDark: '#79132A', // rojo oscuro: fondo del inicio
  yellow: '#F9A825', // amarillo: punto del título y detalles
  coffee: '#302620', // café oscuro: títulos grandes y texto
  cream: '#F5F0E6', // crema: fondo general
  creamLight: '#FFFAF1', // crema claro: tarjetas y barra de navegación
};

export const colors = {
  background: brand.cream,
  surface: brand.creamLight,
  surfaceAlt: '#EDE4D3', // crema más oscuro: rieles de barras, contadores, chips
  border: '#E3D8C5',
  primary: brand.red,
  primaryDark: brand.redDark,
  secondary: brand.redDark,
  accent: brand.yellow,
  onPrimary: brand.creamLight, // texto sobre rojo
  onPrimaryMuted: 'rgba(255, 250, 241, 0.78)',
  onAccent: brand.coffee, // texto sobre amarillo
  overlay: 'rgba(48, 38, 32, 0.5)', // fondo detrás de hojas y modales
  success: '#2E7D32',
  warning: '#E08E0B',
  danger: '#C62828',
  text: brand.coffee,
  textMuted: '#6F6258',
  textDim: '#A39686',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const radius = { sm: 8, md: 12, lg: 16, pill: 999 };

export const typography = {
  title: { fontSize: 24, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  body: { fontSize: 15, color: colors.text },
  caption: { fontSize: 13, color: colors.textMuted },
};

// Tema para React Navigation.
export const navigationTheme = {
  dark: false,
  colors: {
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.secondary,
  },
  fonts: {
    regular: { fontFamily: 'System', fontWeight: '400' },
    medium: { fontFamily: 'System', fontWeight: '500' },
    bold: { fontFamily: 'System', fontWeight: '700' },
    heavy: { fontFamily: 'System', fontWeight: '800' },
  },
};
