import { MessageAction } from '@shared/types/message.types';
import type { MessageResponse } from '@shared/types/message.types';
import { logger } from '@shared/utils/logger';

export async function sendMessage<T = unknown>(action: MessageAction, payload?: unknown): Promise<MessageResponse<T>> {
  try {
    const msg = { action, timestamp: Date.now(), ...(payload !== undefined ? { payload } : {}) };
    return await chrome.runtime.sendMessage(msg) as MessageResponse<T>;
  } catch (e) { logger.error(`sendMessage(${action}) failed`, e); return { success: false, error: String(e) }; }
}

export async function getActiveWhatsAppTab(): Promise<chrome.tabs.Tab | null> {
  try { const tabs = await chrome.tabs.query({ url: 'https://web.whatsapp.com/*' }); return tabs[0] ?? null; }
  catch { return null; }
}

export function getExtensionUrl(path: string): string { return chrome.runtime.getURL(path); }
