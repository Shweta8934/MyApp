import { Platform } from 'react-native';

export const Theme = {
  colors: {
    bg: '#F3F7EC',
    surface: '#FFFFFF',
    surfaceAlt: '#FAFCF6',
    border: '#E6EED8',
    borderSoft: '#EAF1DB',
    text: '#111827',
    textMuted: '#6B7280',
    accent: '#A7D500',
    accentSoft: '#EAF4CC',
    accentMuted: '#E9F2CE',
    successDark: '#324224',
    danger: '#EF4444',
    overlay: 'rgba(0,0,0,0.35)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
  },
  radius: {
    sm: 10,
    md: 12,
    lg: 16,
    xl: 20,
    full: 999,
  },
  typography: {
    family: Platform.select({ ios: 'Avenir Next', android: 'sans-serif', default: 'System' }),
    h1: { fontSize: 30, fontWeight: '700' as const },
    h2: { fontSize: 26, fontWeight: '700' as const },
    body: { fontSize: 15, fontWeight: '400' as const },
    caption: { fontSize: 12, fontWeight: '600' as const },
  },
};
