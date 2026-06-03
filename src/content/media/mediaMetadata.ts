import type { MediaMetadata } from '@shared/types/media.types';
import { MediaType } from '@shared/types/media.types';
import { generateFilename, generateId } from '@shared/utils/generateFilename';
import { getMimeType, getFileSize } from './extractMediaUrl';

export async function buildImageMetadata(img: HTMLImageElement, contactName?: string): Promise<MediaMetadata> {
  const url = img.src;
  const [mimeType, fileSize] = await Promise.all([getMimeType(url), getFileSize(url)]);
  return {
    id: generateId(), type: MediaType.IMAGE, url, blobUrl: url,
    filename: generateFilename({ type: MediaType.IMAGE, mimeType, contactName }),
    fileSize, mimeType,
    dimensions: { width: img.naturalWidth, height: img.naturalHeight },
    timestamp: Date.now(), contactName, thumbnailUrl: url,
  };
}

export async function buildVideoMetadata(video: HTMLVideoElement, contactName?: string): Promise<MediaMetadata> {
  const url = video.src;
  const [mimeType, fileSize] = await Promise.all([getMimeType(url), getFileSize(url)]);
  return {
    id: generateId(), type: MediaType.VIDEO, url, blobUrl: url,
    filename: generateFilename({ type: MediaType.VIDEO, mimeType, contactName }),
    fileSize, mimeType,
    dimensions: { width: video.videoWidth, height: video.videoHeight },
    duration: isNaN(video.duration) ? undefined : video.duration,
    timestamp: Date.now(), contactName,
  };
}

export function getContactName(): string | undefined {
  return document.querySelector<HTMLElement>('[data-testid="conversation-info-header-chat-title"] span')?.textContent?.trim() ?? undefined;
}
