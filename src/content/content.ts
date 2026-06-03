import './styles/injected.css';
import { logger } from '@shared/utils/logger';
import { statusObserver } from './observer/statusObserver';
import { MessageAction } from '@shared/types/message.types';
import type { ChromeMessage } from '@shared/types/message.types';
import { chromeStorage } from '@shared/storage/chromeStorage';
import { APP_CONFIG } from '@shared/constants/config';
import type { AppSettings } from '@shared/types/settings.types';

async function init(): Promise<void> {
  logger.info('Content script loaded on WhatsApp Web');
  const settings = await chromeStorage.get<AppSettings>(APP_CONFIG.STORAGE_KEYS.SETTINGS);
  if (settings?.extensionEnabled === false) {
    logger.info('Extension disabled');
    return;
  }
  statusObserver.start();
  chrome.runtime.onMessage.addListener((msg: ChromeMessage, _s, sendResponse) => {
    void handle(msg).then(sendResponse);
    return true;
  });
  logger.info('Content script ready');
}

async function handle(msg: ChromeMessage): Promise<{ success: boolean }> {
  switch (msg.action) {
    case MessageAction.TOGGLE_EXTENSION: {
      const m = msg as { payload: { enabled: boolean } };
      statusObserver.setEnabled(m.payload.enabled);
      return { success: true };
    }
    case MessageAction.UPDATE_SETTINGS: {
      const m = msg as { payload: AppSettings };
      statusObserver.setEnabled(m.payload.extensionEnabled);
      return { success: true };
    }
    case MessageAction.GET_DETECTED_MEDIA:
      return { success: true, ...{ data: statusObserver.getDetectedMedia() } };
    default:
      return { success: false };
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void init());
} else {
  void init();
}
