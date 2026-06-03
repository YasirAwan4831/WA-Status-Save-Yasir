export const APP_CONFIG = {
  name: 'WA Status Save', version: '1.0.0', WA_URL: 'https://web.whatsapp.com',
  STORAGE_KEYS: {
    SETTINGS: 'wa_save_settings', HISTORY: 'wa_save_history',
    STATS: 'wa_save_stats', DETECTED_MEDIA: 'wa_detected_media',
  },
  MAX_HISTORY_ITEMS: 500, MAX_CONCURRENT_DOWNLOADS: 3,
  MAX_RETRIES: 3, RETRY_DELAY_MS: 1000, BATCH_DELAY_MS: 500,
  TOAST_DURATION_MS: 3000, OBSERVER_DEBOUNCE_MS: 300,
  DEFAULT_IMAGE_PREFIX: 'WA_Status_IMG', DEFAULT_VIDEO_PREFIX: 'WA_Status_VID',
  DEFAULT_DOWNLOAD_FOLDER: 'WA-Statuses',
} as const;

export const MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': '.jpg', 'image/png': '.png', 'image/gif': '.gif', 'image/webp': '.webp',
  'video/mp4': '.mp4', 'video/webm': '.webm', 'video/ogg': '.ogv',
};
