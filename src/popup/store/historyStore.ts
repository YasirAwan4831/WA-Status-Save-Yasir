import { create } from 'zustand';
import type { DownloadHistory, DownloadStats } from '@shared/types/download.types';
import { MessageAction } from '@shared/types/message.types';
import { logger } from '@shared/utils/logger';

const EMPTY: DownloadStats = { totalDownloaded: 0, totalImages: 0, totalVideos: 0, totalSize: 0 };

interface HistoryState {
  history: DownloadHistory[];
  stats: DownloadStats;
  isLoading: boolean;
  searchQuery: string;
  loadHistory: () => Promise<void>;
  loadStats: () => Promise<void>;
  clearHistory: () => Promise<void>;
  setSearchQuery: (q: string) => void;
  getFiltered: () => DownloadHistory[];
}

export const useHistoryStore = create<HistoryState>()((set, get) => ({
  history: [],
  stats: { ...EMPTY },
  isLoading: false,
  searchQuery: '',

  loadHistory: async () => {
    set({ isLoading: true });
    try {
      const res = await chrome.runtime.sendMessage({ action: MessageAction.GET_DOWNLOAD_HISTORY, timestamp: Date.now() });
      if (res?.success) set({ history: res.data ?? [] });
    } catch (e) { logger.error('loadHistory', e); }
    finally { set({ isLoading: false }); }
  },

  loadStats: async () => {
    try {
      const res = await chrome.runtime.sendMessage({ action: MessageAction.GET_STATS, timestamp: Date.now() });
      if (res?.success && res.data) set({ stats: res.data as DownloadStats });
    } catch (e) { logger.error('loadStats', e); }
  },

  clearHistory: async () => {
    try {
      await chrome.runtime.sendMessage({ action: MessageAction.CLEAR_HISTORY, timestamp: Date.now() });
      set({ history: [], stats: { ...EMPTY } });
    } catch (e) { logger.error('clearHistory', e); }
  },

  setSearchQuery: (q) => set({ searchQuery: q }),

  getFiltered: () => {
    const { history, searchQuery } = get();
    if (!searchQuery.trim()) return history;
    const q = searchQuery.toLowerCase();
    return history.filter(h => h.filename.toLowerCase().includes(q) || h.contactName?.toLowerCase().includes(q));
  },
}));
