export function showNotification(id: string, title: string, message: string): void {
  chrome.notifications.create(id, {
    type: 'basic', iconUrl: chrome.runtime.getURL('icons/icon-48.png'),
    title, message, priority: 1,
  });
}
export function clearNotification(id: string): void { chrome.notifications.clear(id); }
