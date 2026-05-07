import { StyleSheet } from 'react-native';

/**
 * Skincare & Cosmetics Theme
 * Optimized with user-provided colors (#A7D500, #B7C493)
 */
export const Theme = {
  colors: {
    primary: '#A7D500', // Lime
    sage: '#B7C493',    // Soft Sage
    background: '#ffffff',
    surface: '#ffffff',
    glass: 'rgba(255, 255, 255, 0.4)',
    textPrimary: '#1a1a1a',
    textSecondary: '#4a4a4a',
    white: '#ffffff',
    border: '#eeeeee',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: '700' as const,
      lineHeight: 40,
    },
    h2: {
      fontSize: 24,
      fontWeight: '700' as const,
      lineHeight: 32,
    },
    bodyLarge: {
      fontSize: 18,
      fontWeight: '500' as const,
      lineHeight: 26,
    },
    bodyMedium: {
      fontSize: 16,
      fontWeight: 'normal' as const,
      lineHeight: 24,
    },
    caption: {
      fontSize: 12,
      fontWeight: 'normal' as const,
      lineHeight: 16,
    },
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 20,
    xl: 40,
    full: 9999,
  },
  shadow: {
    soft: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 10,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.1,
      shadowRadius: 15,
      elevation: 4,
    },
  },
};

export const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  glassCard: {
    backgroundColor: Theme.colors.glass,
    borderRadius: Theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    padding: Theme.spacing.xl,
  },
  button: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: Theme.spacing.md,
    borderRadius: Theme.borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  buttonText: {
    ...Theme.typography.bodyLarge,
    color: '#000',
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#fff',
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    color: '#000',
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: Theme.spacing.md,
  },
});
