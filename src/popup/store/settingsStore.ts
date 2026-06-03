import { create } from 'zustand';
import { DEFAULT_SETTINGS } from '@shared/types/settings.types';
import type { AppSettings } from '@shared/types/settings.types';
import { MessageAction } from '@shared/types/message.types';
import { logger } from '@shared/utils/logger';

interface SettingsState {
  settings: AppSettings;
  isLoading: boolean;
  isSaving: boolean;
  loadSettings: () => Promise<void>;
  updateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void;
  saveSettings: () => Promise<void>;
  resetSettings: () => void;
}

export const useSettingsStore = create<SettingsState>()((set, get) => ({
  settings: { ...DEFAULT_SETTINGS },
  isLoading: false,
  isSaving: false,

  loadSettings: async () => {
    set({ isLoading: true });
    try {
      const res = await chrome.runtime.sendMessage({ action: MessageAction.GET_SETTINGS, timestamp: Date.now() });
      if (res?.success && res.data) set({ settings: { ...DEFAULT_SETTINGS, ...res.data } });
    } catch (e) { logger.error('loadSettings', e); }
    finally { set({ isLoading: false }); }
  },

  updateSetting: (key, value) => set((s) => ({ settings: { ...s.settings, [key]: value } })),

  saveSettings: async () => {
    set({ isSaving: true });
    try {
      await chrome.runtime.sendMessage({ action: MessageAction.SAVE_SETTINGS, payload: get().settings, timestamp: Date.now() });
    } catch (e) { logger.error('saveSettings', e); }
    finally { set({ isSaving: false }); }
  },

  resetSettings: () => set({ settings: { ...DEFAULT_SETTINGS } }),
}));
