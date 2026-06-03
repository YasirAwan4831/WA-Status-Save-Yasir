const cache = new Map<string, { value: unknown; expiresAt: number }>();

export const cacheService = {
  set<T>(key: string, value: T, ttlMs = 60_000): void {
    cache.set(key, { value, expiresAt: Date.now() + ttlMs });
  },
  get<T>(key: string): T | null {
    const entry = cache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) { cache.delete(key); return null; }
    return entry.value as T;
  },
  clear(): void { cache.clear(); },
};
