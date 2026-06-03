import { logger } from '@shared/utils/logger';

export function setupContextMenus(): void {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: 'wa-save-open', title: 'Open WhatsApp Web', contexts: ['action'] });
  });
  chrome.contextMenus.onClicked.addListener(info => {
    if (info.menuItemId === 'wa-save-open') chrome.tabs.create({ url: 'https://web.whatsapp.com', active: true });
  });
  chrome.tabs.onActivated.addListener(async ({ tabId }) => {
    try {
      const tab = await chrome.tabs.get(tabId);
      if (!tab.url?.includes('web.whatsapp.com')) chrome.action.setBadgeText({ text: '', tabId });
    } catch { /* closed */ }
  });
  logger.info('Event listeners ready');
}
