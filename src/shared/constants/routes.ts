export const ROUTES = { HOME:'home', DOWNLOADS:'downloads', HISTORY:'history', SETTINGS:'settings', ABOUT:'about' } as const;
export type Route = typeof ROUTES[keyof typeof ROUTES];
