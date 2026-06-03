import type { MediaMetadata, MediaType } from './media.types';

export enum DownloadStatus {
  QUEUED = 'queued', IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed', FAILED = 'failed', CANCELLED = 'cancelled',
}

export interface DownloadItem {
  id: string; media: MediaMetadata; status: DownloadStatus; progress: number;
  error?: string; downloadId?: number; savedPath?: string;
  startedAt: number; completedAt?: number; retryCount: number;
}

export interface DownloadHistory {
  id: string; filename: string; type: MediaType; url: string;
  thumbnailUrl?: string; fileSize?: number; downloadedAt: number;
  savedPath?: string; contactName?: string;
}

export interface DownloadStats {
  totalDownloaded: number; totalImages: number; totalVideos: number;
  totalSize: number; lastDownloadAt?: number;
}

export interface BatchDownloadResult { successful: string[]; failed: string[]; total: number; }
