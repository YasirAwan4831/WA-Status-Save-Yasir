import type { MediaMetadata } from '@shared/types/media.types';
import { downloadImage } from './downloadImage';
import { downloadVideo } from './downloadVideo';
import { MediaType } from '@shared/types/media.types';
import { logger } from '@shared/utils/logger';

let autoEnabled = false;
const autoQueue = new Set<string>();

export function setAutoDownload(enabled: boolean): void {
  autoEnabled = enabled;
  logger.info(`Auto-download ${enabled ? 'enabled' : 'disabled'}`);
}

export async function handleAutoDownload(media: MediaMetadata): Promise<void> {
  if (!autoEnabled || autoQueue.has(media.id)) return;
  autoQueue.add(media.id);
  try {
    if (media.type === MediaType.IMAGE) await downloadImage(media);
    else if (media.type === MediaType.VIDEO) await downloadVideo(media);
  } catch (e) {
    logger.error('Auto-download failed', e);
  }
}
