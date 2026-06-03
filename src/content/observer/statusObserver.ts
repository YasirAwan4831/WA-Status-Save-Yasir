import { logger } from '@shared/utils/logger';
import { debounce } from '@shared/utils/debounce';
import { APP_CONFIG } from '@shared/constants/config';
import { MessageAction } from '@shared/types/message.types';
import { MESSAGES } from '@shared/constants/messages';
import type { DetectedMedia, MediaMetadata } from '@shared/types/media.types';
import { buildImageMetadata, buildVideoMetadata, getContactName } from '../media/mediaMetadata';
import { injectDownloadButton, removeAllButtons } from '../inject/injectDownloadButton';
import { showToast } from '../inject/injectToast';

const processed = new WeakSet<HTMLElement>();

export class StatusObserver {
  private observer: MutationObserver | null = null;
  private detected: DetectedMedia[] = [];
  private enabled = true;

  start(): void {
    this.stop();
    const scan = debounce(() => {
      void this.scan();
    }, APP_CONFIG.OBSERVER_DEBOUNCE_MS);
    this.observer = new MutationObserver((muts) => {
      if (!this.enabled) return;
      if (muts.some((m) => m.addedNodes.length > 0 || m.type === 'attributes')) scan();
    });
    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src'],
    });
    void this.scan();
    logger.info('Observer started');
  }

  stop(): void {
    this.observer?.disconnect();
    this.observer = null;
  }
  setEnabled(e: boolean): void {
    this.enabled = e;
    if (!e) removeAllButtons();
  }
  getDetectedMedia(): DetectedMedia[] {
    return [...this.detected];
  }

  private async scan(): Promise<void> {
    const contact = getContactName();
    for (const img of document.querySelectorAll<HTMLImageElement>('img[src^="blob:"]'))
      await this.processImg(img, contact);
    for (const vid of document.querySelectorAll<HTMLVideoElement>('video[src^="blob:"]'))
      await this.processVid(vid, contact);
    if (this.detected.length > 0) this.report();
  }

  private async processImg(img: HTMLImageElement, contact?: string): Promise<void> {
    const c = container(img);
    if (!c || processed.has(c)) return;
    processed.add(c);
    try {
      const meta = await buildImageMetadata(img, contact);
      this.detected.push({ element: c, metadata: meta });
      injectDownloadButton(c, meta, (m) => void this.download(m));
    } catch (e) {
      logger.warn('processImg failed', e);
    }
  }

  private async processVid(vid: HTMLVideoElement, contact?: string): Promise<void> {
    const c = container(vid);
    if (!c || processed.has(c)) return;
    processed.add(c);
    try {
      const meta = await buildVideoMetadata(vid, contact);
      this.detected.push({ element: c, metadata: meta });
      injectDownloadButton(c, meta, (m) => void this.download(m));
    } catch (e) {
      logger.warn('processVid failed', e);
    }
  }

  private async download(media: MediaMetadata): Promise<void> {
    showToast('loading', MESSAGES.DOWNLOAD.STARTED);
    try {
      await chrome.runtime.sendMessage({
        action: MessageAction.DOWNLOAD_MEDIA,
        payload: media,
        timestamp: Date.now(),
      });
      showToast('success', MESSAGES.DOWNLOAD.SUCCESS);
    } catch (e) {
      logger.error('Download failed', e);
      showToast('error', MESSAGES.DOWNLOAD.ERROR);
    }
  }

  private report(): void {
    chrome.runtime
      .sendMessage({
        action: MessageAction.MEDIA_DETECTED,
        payload: { count: this.detected.length, items: this.detected.map((d) => d.metadata) },
        timestamp: Date.now(),
      })
      .catch(() => undefined);
  }
}

function container(el: HTMLElement): HTMLElement | null {
  let node: HTMLElement | null = el;
  for (let i = 0; i < 5; i++) {
    if (!node) return null;
    const p: HTMLElement | null = node.parentElement;
    if (!p || p.tagName === 'BODY') return node;
    if (p.hasAttribute('data-testid')) return node;
    node = p;
  }
  return node;
}

export const statusObserver = new StatusObserver();
