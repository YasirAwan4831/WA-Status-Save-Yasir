import type { MediaMetadata } from '@shared/types/media.types';
import { MediaType } from '@shared/types/media.types';
import { logger } from '@shared/utils/logger';

const BTN_ATTR = 'data-wa-save-btn';

export function injectDownloadButton(container: HTMLElement, media: MediaMetadata, onDownload: (m: MediaMetadata) => void): void {
  container.querySelector(`[${BTN_ATTR}]`)?.remove();
  const btn = document.createElement('button');
  btn.setAttribute(BTN_ATTR, 'true');
  btn.className = `wa-save-btn wa-save-btn--${media.type === MediaType.IMAGE ? 'image' : 'video'}`;
  btn.title = `Save ${media.type === MediaType.IMAGE ? 'Image' : 'Video'}`;
  btn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
    </svg><span>Save</span>`;
  btn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); onDownload(media); setLoading(btn); });
  container.style.position = 'relative';
  container.appendChild(btn);
  logger.debug('Button injected', { type: media.type });
}

function setLoading(btn: HTMLButtonElement): void {
  btn.disabled = true;
  btn.innerHTML = `<svg class="wa-spin" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity=".25"/><path d="M21 12a9 9 0 00-9-9"/></svg><span>Saving...</span>`;
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Saved!</span>`;
  }, 1500);
}

export function removeAllButtons(): void { document.querySelectorAll(`[${BTN_ATTR}]`).forEach(e => e.remove()); }
