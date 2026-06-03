import { MessageAction } from '@shared/types/message.types';
import type { ChromeMessage, MessageResponse } from '@shared/types/message.types';
import type { DownloadHistory, DownloadStats } from '@shared/types/download.types';
import type { AppSettings } from '@shared/types/settings.types';
import type { MediaMetadata } from '@shared/types/media.types';
import { DEFAULT_SETTINGS } from '@shared/types/settings.types';
import { logger } from '@shared/utils/logger';
import { chromeStorage } from '@shared/storage/chromeStorage';
import { APP_CONFIG } from '@shared/constants/config';
import { downloadManager } from './downloadManager';

export function setupMessageHandler(): void {
  chrome.runtime.onMessage.addListener((msg: ChromeMessage, sender, sendResponse) => {
    logger.debug('Message', { action: msg.action });
    handle(msg, sender).then(sendResponse).catch((e: unknown) => sendResponse({ success: false, error: String(e) }));
    return true;
  });
}

async function handle(msg: ChromeMessage, sender: chrome.runtime.MessageSender): Promise<MessageResponse> {
  switch (msg.action) {
    case MessageAction.PING: return { success: true, data: 'pong' };

    case MessageAction.DOWNLOAD_MEDIA: {
      const item = await downloadManager.download((msg as { payload: MediaMetadata }).payload);
      return { success: true, data: item };
    }
    case MessageAction.BATCH_DOWNLOAD: {
      const res = await downloadManager.batchDownload((msg as { payload: MediaMetadata[] }).payload);
      return { success: true, data: res };
    }
    case MessageAction.GET_DOWNLOAD_HISTORY: {
      const h = await chromeStorage.get<DownloadHistory[]>(APP_CONFIG.STORAGE_KEYS.HISTORY);
      return { success: true, data: h ?? [] };
    }
    case MessageAction.CLEAR_HISTORY: {
      await chromeStorage.remove(APP_CONFIG.STORAGE_KEYS.HISTORY);
      await chromeStorage.remove(APP_CONFIG.STORAGE_KEYS.STATS);
      return { success: true };
    }
    case MessageAction.GET_STATS: {
      const s = await chromeStorage.get<DownloadStats>(APP_CONFIG.STORAGE_KEYS.STATS);
      return { success: true, data: s ?? { totalDownloaded:0, totalImages:0, totalVideos:0, totalSize:0 } };
    }
    case MessageAction.GET_SETTINGS: {
      const s = await chromeStorage.get<AppSettings>(APP_CONFIG.STORAGE_KEYS.SETTINGS);
      return { success: true, data: { ...DEFAULT_SETTINGS, ...(s ?? {}) } };
    }
    case MessageAction.SAVE_SETTINGS: {
      const payload = (msg as { payload: AppSettings }).payload;
      await chromeStorage.set(APP_CONFIG.STORAGE_KEYS.SETTINGS, payload);
      await broadcast({ action: MessageAction.UPDATE_SETTINGS, payload, timestamp: Date.now() });
      return { success: true };
    }
    case MessageAction.OPEN_WHATSAPP: {
      const tabs = await chrome.tabs.query({ url: 'https://web.whatsapp.com/*' });
      if (tabs.length > 0 && tabs[0].id !== undefined) {
        await chrome.tabs.update(tabs[0].id, { active: true });
        if (tabs[0].windowId !== undefined) await chrome.windows.update(tabs[0].windowId, { focused: true });
      } else {
        await chrome.tabs.create({ url: 'https://web.whatsapp.com', active: true });
      }
      return { success: true };
    }
    case MessageAction.MEDIA_DETECTED: {
      const count = (msg as { payload: { count: number } }).payload.count;
      if (sender.tab?.id !== undefined) {
        chrome.action.setBadgeText({ text: count > 0 ? String(count) : '', tabId: sender.tab.id });
      }
      return { success: true };
    }
    default: return { success: false, error: `Unknown: ${msg.action}` };
  }
}

async function broadcast(msg: ChromeMessage): Promise<void> {
  const tabs = await chrome.tabs.query({ url: 'https://web.whatsapp.com/*' });
  for (const tab of tabs) {
    if (tab.id !== undefined) { try { await chrome.tabs.sendMessage(tab.id, msg); } catch { /* tab not ready */ } }
  }
}
