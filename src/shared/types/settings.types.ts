export enum Theme { DARK = 'dark', LIGHT = 'light', SYSTEM = 'system' }
export enum NotificationLevel { ALL = 'all', ERRORS_ONLY = 'errors_only', NONE = 'none' }

export interface AppSettings {
  extensionEnabled: boolean; autoDownload: boolean; theme: Theme;
  animationsEnabled: boolean; showBadgeCount: boolean;
  downloadImages: boolean; downloadVideos: boolean;
  generateTimestampFilename: boolean; includeContactName: boolean;
  notificationLevel: NotificationLevel; soundEnabled: boolean;
  maxRetries: number; batchDelay: number; maxConcurrentDownloads: number;
  customDownloadPath: string;
}

export const DEFAULT_SETTINGS: AppSettings = {
  extensionEnabled: true, autoDownload: false, theme: Theme.DARK,
  animationsEnabled: true, showBadgeCount: true,
  downloadImages: true, downloadVideos: true,
  generateTimestampFilename: true, includeContactName: false,
  notificationLevel: NotificationLevel.ALL, soundEnabled: false,
  maxRetries: 3, batchDelay: 500, maxConcurrentDownloads: 3,
  customDownloadPath: 'WA-Statuses',
};
