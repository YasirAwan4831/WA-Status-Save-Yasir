import { chromeStorage } from '@shared/storage/chromeStorage';
import { APP_CONFIG } from '@shared/constants/config';
import type { AppSettings } from '@shared/types/settings.types';
import type { DownloadHistory, DownloadStats } from '@shared/types/download.types';
import { DEFAULT_SETTINGS } from '@shared/types/settings.types';

export const storageService = {
  getSettings: () => chromeStorage.get<AppSettings>(APP_CONFIG.STORAGE_KEYS.SETTINGS),
  saveSettings: (s: AppSettings) => chromeStorage.set(APP_CONFIG.STORAGE_KEYS.SETTINGS, s),
  resetSettings: () => chromeStorage.set(APP_CONFIG.STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS),
  getHistory: () => chromeStorage.get<DownloadHistory[]>(APP_CONFIG.STORAGE_KEYS.HISTORY),
  clearHistory: () => chromeStorage.remove(APP_CONFIG.STORAGE_KEYS.HISTORY),
  getStats: () => chromeStorage.get<DownloadStats>(APP_CONFIG.STORAGE_KEYS.STATS),
};
