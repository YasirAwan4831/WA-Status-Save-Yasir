import { logger } from '../utils/logger';

class ChromeStorage {
  private area: chrome.storage.StorageArea;
  constructor(area: 'local' | 'sync' = 'local') {
    this.area = chrome.storage[area];
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const r = await this.area.get(key);
      return (r[key] as T) ?? null;
    } catch (e) {
      logger.error(`get(${key}) failed`, e);
      return null;
    }
  }
  async set<T>(key: string, value: T): Promise<boolean> {
    try {
      await this.area.set({ [key]: value });
      return true;
    } catch (e) {
      logger.error(`set(${key}) failed`, e);
      return false;
    }
  }
  async remove(key: string): Promise<boolean> {
    try {
      await this.area.remove(key);
      return true;
    } catch (e) {
      logger.error(`remove(${key}) failed`, e);
      return false;
    }
  }
  async clear(): Promise<boolean> {
    try {
      await this.area.clear();
      return true;
    } catch (e) {
      logger.error('clear() failed', e);
      return false;
    }
  }
  onChanged(
    cb: (
      changes: { [key: string]: chrome.storage.StorageChange },
      areaName: chrome.storage.AreaName
    ) => void
  ): () => void {
    chrome.storage.onChanged.addListener(cb);
    return () => chrome.storage.onChanged.removeListener(cb);
  }
}

export const chromeStorage = new ChromeStorage('local');
