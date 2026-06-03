import { logger } from '@shared/utils/logger';

export async function getMimeType(blobUrl: string): Promise<string> {
  try { const r = await fetch(blobUrl); return (await r.blob()).type || 'application/octet-stream'; }
  catch { return 'application/octet-stream'; }
}

export async function getFileSize(blobUrl: string): Promise<number> {
  try { const r = await fetch(blobUrl); return (await r.blob()).size; }
  catch { logger.warn('getFileSize failed', blobUrl); return 0; }
}

export async function blobToDataUrl(blobUrl: string): Promise<string> {
  const r = await fetch(blobUrl);
  const blob = await r.blob();
  return new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onloadend = () => res(reader.result as string);
    reader.onerror = rej;
    reader.readAsDataURL(blob);
  });
}
