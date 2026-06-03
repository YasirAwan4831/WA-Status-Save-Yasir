import { MessageAction } from '@shared/types/message.types';
import type { MediaMetadata } from '@shared/types/media.types';

export async function requestDownload(media: MediaMetadata): Promise<void> {
  await chrome.runtime.sendMessage({ action: MessageAction.DOWNLOAD_MEDIA, payload: media, timestamp: Date.now() });
}

export async function requestBatchDownload(items: MediaMetadata[]): Promise<void> {
  await chrome.runtime.sendMessage({ action: MessageAction.BATCH_DOWNLOAD, payload: items, timestamp: Date.now() });
}
