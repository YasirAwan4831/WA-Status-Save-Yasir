export function isExtensionContext(): boolean { return typeof chrome !== 'undefined' && !!chrome.runtime?.id; }
export function setBadge(text: string, tabId?: number): void { chrome.action.setBadgeText({ text, ...(tabId ? { tabId } : {}) }); }
export function clearBadge(tabId?: number): void { chrome.action.setBadgeText({ text: '', ...(tabId ? { tabId } : {}) }); }
export async function getCurrentTab(): Promise<chrome.tabs.Tab | undefined> {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  return tabs[0];
}
