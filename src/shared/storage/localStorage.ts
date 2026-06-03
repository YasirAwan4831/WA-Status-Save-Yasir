// Thin wrapper around window.localStorage for non-extension contexts
export const localStorageUtil = {
  get<T>(key: string): T | null {
    try { const v = window.localStorage.getItem(key); return v ? JSON.parse(v) as T : null; }
    catch { return null; }
  },
  set<T>(key: string, value: T): void {
    try { window.localStorage.setItem(key, JSON.stringify(value)); }
    catch { /* quota exceeded */ }
  },
  remove(key: string): void { window.localStorage.removeItem(key); },
  clear(): void { window.localStorage.clear(); },
};
