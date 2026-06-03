import { logger } from '@shared/utils/logger';
import { setupMessageHandler } from './messageHandler';
import { setupContextMenus } from './eventListeners';

logger.info('Background service worker started');
setupMessageHandler();
setupContextMenus();

chrome.runtime.onInstalled.addListener((d) => {
  logger.info('Installed', { reason: d.reason });
  chrome.action.setBadgeBackgroundColor({ color: '#25D366' });
  if (d.reason === 'install') chrome.tabs.create({ url: 'https://web.whatsapp.com', active: true });
});

self.addEventListener('fetch', () => undefined);
