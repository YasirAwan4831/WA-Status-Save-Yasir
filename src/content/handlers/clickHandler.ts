import type { MediaMetadata } from '@shared/types/media.types';
import { MessageAction } from '@shared/types/message.types';
import { showToast } from '../inject/injectToast';
import { MESSAGES } from '@shared/constants/messages';
import { logger } from '@shared/utils/logger';

export async function handleClickDownload(media: MediaMetadata): Promise<void> {
  showToast('loading', MESSAGES.DOWNLOAD.STARTED);
  try {
    await chrome.runtime.sendMessage({ action: MessageAction.DOWNLOAD_MEDIA, payload: media, timestamp: Date.now() });
    showToast('success', MESSAGES.DOWNLOAD.SUCCESS);
  } catch (e) {
    logger.error('Click download failed', e);
    showToast('error', MESSAGES.DOWNLOAD.ERROR);
  }
}
