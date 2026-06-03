import { MessageAction } from '@shared/types/message.types';
import type { MediaMetadata } from '@shared/types/media.types';
import type { BatchDownloadResult } from '@shared/types/download.types';
import { showToast } from '../inject/injectToast';
import { MESSAGES } from '@shared/constants/messages';

export async function batchDownload(items: MediaMetadata[]): Promise<BatchDownloadResult | null> {
  if (items.length === 0) return null;
  showToast('loading', MESSAGES.DOWNLOAD.BATCH(items.length));
  try {
    const res = await chrome.runtime.sendMessage({ action: MessageAction.BATCH_DOWNLOAD, payload: items, timestamp: Date.now() });
    if (res?.success) {
      showToast('success', `${(res.data as BatchDownloadResult).successful.length} statuses saved! 🎉`);
      return res.data as BatchDownloadResult;
    }
    return null;
  } catch (e) {
    showToast('error', 'Batch download failed');
    throw e;
  }
}
