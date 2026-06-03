export function isBlobUrl(url: string): boolean { return url.startsWith('blob:'); }

export function formatFileSize(bytes: number): string {
  if (!bytes) return '0 B';
  const k = 1024, sizes = ['B','KB','MB','GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes/Math.pow(k,i)).toFixed(1))} ${sizes[i]}`;
}

export function formatRelativeTime(ts: number): string {
  const s = Math.floor((Date.now()-ts)/1000);
  if (s < 60) return 'Just now';
  const m = Math.floor(s/60); if (m < 60) return `${m}m ago`;
  const h = Math.floor(m/60); if (h < 24) return `${h}h ago`;
  return `${Math.floor(h/24)}d ago`;
}

export function formatDuration(sec: number): string {
  const m = Math.floor(sec/60), s = Math.floor(sec%60);
  return `${m}:${String(s).padStart(2,'0')}`;
}
