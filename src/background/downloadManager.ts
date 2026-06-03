import type { MediaMetadata } from '@shared/types/media.types';
import { MediaType } from '@shared/types/media.types';
import { DownloadStatus } from '@shared/types/download.types';
import type { DownloadItem, DownloadHistory, DownloadStats, BatchDownloadResult } from '@shared/types/download.types';
import { chromeStorage } from '@shared/storage/chromeStorage';
import { APP_CONFIG } from '@shared/constants/config';
import { generateId } from '@shared/utils/generateFilename';
import { logger } from '@shared/utils/logger';
import { sleep } from '@shared/utils/retry';

class DownloadManager {
  private active = new Map<string, DownloadItem>();
  private queue: DownloadItem[] = [];
  private running = false;

  async download(media: MediaMetadata): Promise<DownloadItem> {
    const item: DownloadItem = { id: generateId(), media, status: DownloadStatus.QUEUED, progress: 0, startedAt: Date.now(), retryCount: 0 };
    this.queue.push(item);
    void this.process();
    return item;
  }

  async batchDownload(items: MediaMetadata[]): Promise<BatchDownloadResult> {
    const result: BatchDownloadResult = { successful: [], failed: [], total: items.length };
    for (const m of items) {
      try { const i = await this.download(m); result.successful.push(i.id); await sleep(APP_CONFIG.BATCH_DELAY_MS); }
      catch { result.failed.push(m.id); }
    }
    return result;
  }

  private async process(): Promise<void> {
    if (this.running) return;
    this.running = true;
    while (this.queue.length > 0) {
      const activeCount = [...this.active.values()].filter(d => d.status === DownloadStatus.IN_PROGRESS).length;
      if (activeCount >= APP_CONFIG.MAX_CONCURRENT_DOWNLOADS) { await sleep(500); continue; }
      const item = this.queue.shift();
      if (item) void this.execute(item);
    }
    this.running = false;
  }

  private async execute(item: DownloadItem): Promise<void> {
    item.status = DownloadStatus.IN_PROGRESS;
    this.active.set(item.id, item);
    try {
      const url = item.media.blobUrl ?? item.media.url;
      const sub = item.media.type === MediaType.IMAGE ? 'Images' : 'Videos';
      const filename = `${APP_CONFIG.DEFAULT_DOWNLOAD_FOLDER}/${sub}/${item.media.filename}`;
      const dlId = await new Promise<number>((res, rej) => {
        chrome.downloads.download({ url, filename, conflictAction: 'uniquify', saveAs: false }, id => {
          chrome.runtime.lastError ? rej(new Error(chrome.runtime.lastError.message)) : res(id);
        });
      });
      item.downloadId = dlId; item.status = DownloadStatus.COMPLETED;
      item.progress = 100; item.completedAt = Date.now();
      await this.saveHistory(item);
      await this.updateStats(item);
      logger.info('Download complete', { id: item.id });
    } catch (e) {
      item.status = DownloadStatus.FAILED;
      item.error = e instanceof Error ? e.message : String(e);
      logger.error('Download failed', item.error);
    } finally { this.active.delete(item.id); }
  }

  private async saveHistory(item: DownloadItem): Promise<void> {
    const hist = (await chromeStorage.get<DownloadHistory[]>(APP_CONFIG.STORAGE_KEYS.HISTORY)) ?? [];
    const entry: DownloadHistory = {
      id: item.id, filename: item.media.filename, type: item.media.type, url: item.media.url,
      thumbnailUrl: item.media.thumbnailUrl, fileSize: item.media.fileSize,
      downloadedAt: item.completedAt ?? Date.now(), contactName: item.media.contactName,
    };
    await chromeStorage.set(APP_CONFIG.STORAGE_KEYS.HISTORY, [entry, ...hist].slice(0, APP_CONFIG.MAX_HISTORY_ITEMS));
  }

  private async updateStats(item: DownloadItem): Promise<void> {
    const s = (await chromeStorage.get<DownloadStats>(APP_CONFIG.STORAGE_KEYS.STATS)) ?? { totalDownloaded:0, totalImages:0, totalVideos:0, totalSize:0 };
    await chromeStorage.set<DownloadStats>(APP_CONFIG.STORAGE_KEYS.STATS, {
      totalDownloaded: s.totalDownloaded + 1,
      totalImages: s.totalImages + (item.media.type === MediaType.IMAGE ? 1 : 0),
      totalVideos: s.totalVideos + (item.media.type === MediaType.VIDEO ? 1 : 0),
      totalSize: s.totalSize + (item.media.fileSize ?? 0),
      lastDownloadAt: Date.now(),
    });
  }
}

export const downloadManager = new DownloadManager();
