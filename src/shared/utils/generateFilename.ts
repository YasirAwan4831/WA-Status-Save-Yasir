import { MediaType } from '../types/media.types';
import { APP_CONFIG, MIME_TO_EXT } from '../constants/config';

interface FilenameOpts { type: MediaType; mimeType: string; timestamp?: number; contactName?: string; }

export function generateFilename({ type, mimeType, timestamp = Date.now(), contactName }: FilenameOpts): string {
  const prefix = type === MediaType.IMAGE ? APP_CONFIG.DEFAULT_IMAGE_PREFIX : APP_CONFIG.DEFAULT_VIDEO_PREFIX;
  const ext = MIME_TO_EXT[mimeType] ?? (type === MediaType.IMAGE ? '.jpg' : '.mp4');
  const d = new Date(timestamp);
  const date = `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`;
  const time = `${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
  const parts = [prefix, date, time];
  if (contactName) { const s = contactName.replace(/[^\w\s]/g,'').replace(/\s+/g,'_').slice(0,30); if(s) parts.splice(1,0,s); }
  return parts.join('_') + ext;
}

function pad(n: number): string { return String(n).padStart(2,'0'); }

export function generateId(): string { return `${Date.now()}_${Math.random().toString(36).slice(2,9)}`; }
