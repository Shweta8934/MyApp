export const ROUTES = {
  SPLASH: 'splash',
  LOGIN: 'login',
  DASHBOARD: 'dashboard',
  DETAILS: 'details',
  PROFILE: 'profile',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
