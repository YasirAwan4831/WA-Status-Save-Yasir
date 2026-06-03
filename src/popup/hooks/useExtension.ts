import { useEffect, useState } from 'react';

export function useExtension() {
  const [isOnWhatsApp, setIsOnWhatsApp] = useState(false);
  const [tabId, setTabId] = useState<number | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    check();
    chrome.tabs.onActivated.addListener(check);
    chrome.tabs.onUpdated.addListener((_id, info) => { if (info.status === 'complete') check(); });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function check(): Promise<void> {
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      const on = tabs[0]?.url?.includes('web.whatsapp.com') ?? false;
      setIsOnWhatsApp(on);
      setTabId(tabs[0]?.id ?? null);
    } catch {
      setIsOnWhatsApp(false);
    } finally { setChecking(false); }
  }

  return { isOnWhatsApp, tabId, checking };
}
