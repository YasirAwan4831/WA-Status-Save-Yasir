export enum MediaType { IMAGE = 'image', VIDEO = 'video', UNKNOWN = 'unknown' }
export enum MediaStatus { PENDING = 'pending', DOWNLOADING = 'downloading', DOWNLOADED = 'downloaded', FAILED = 'failed' }

export interface MediaDimensions { width: number; height: number; }

export interface MediaMetadata {
  id: string;
  type: MediaType;
  url: string;
  blobUrl?: string;
  filename: string;
  fileSize?: number;
  mimeType: string;
  dimensions?: MediaDimensions;
  duration?: number;
  timestamp: number;
  contactName?: string;
  thumbnailUrl?: string;
}

export interface DetectedMedia { element: HTMLElement; metadata: MediaMetadata; }

export interface MediaBatch {
  id: string;
  items: MediaMetadata[];
  totalCount: number;
  downloadedCount: number;
  failedCount: number;
  startedAt: number;
  completedAt?: number;
}
