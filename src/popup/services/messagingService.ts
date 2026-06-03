export async function pingBackground(): Promise<boolean> {
  try {
    const res = await chrome.runtime.sendMessage({ action: 'PING', timestamp: Date.now() });
    return res?.success === true;
  } catch { return false; }
}
