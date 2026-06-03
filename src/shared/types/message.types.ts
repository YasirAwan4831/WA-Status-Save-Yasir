import type { MediaMetadata } from './media.types';
import type { DownloadItem } from './download.types';

export enum MessageAction {
  DOWNLOAD_MEDIA = 'DOWNLOAD_MEDIA', BATCH_DOWNLOAD = 'BATCH_DOWNLOAD',
  GET_DETECTED_MEDIA = 'GET_DETECTED_MEDIA', MEDIA_DETECTED = 'MEDIA_DETECTED',
  TOGGLE_EXTENSION = 'TOGGLE_EXTENSION', UPDATE_SETTINGS = 'UPDATE_SETTINGS',
  GET_DOWNLOAD_HISTORY = 'GET_DOWNLOAD_HISTORY', CLEAR_HISTORY = 'CLEAR_HISTORY',
  GET_STATS = 'GET_STATS', OPEN_WHATSAPP = 'OPEN_WHATSAPP',
  GET_SETTINGS = 'GET_SETTINGS', SAVE_SETTINGS = 'SAVE_SETTINGS',
  DOWNLOAD_PROGRESS = 'DOWNLOAD_PROGRESS', DOWNLOAD_COMPLETE = 'DOWNLOAD_COMPLETE',
  DOWNLOAD_ERROR = 'DOWNLOAD_ERROR', PING = 'PING',
}

export interface BaseMessage { action: MessageAction; timestamp: number; }

export interface DownloadMediaMessage extends BaseMessage { action: MessageAction.DOWNLOAD_MEDIA; payload: MediaMetadata; }
export interface BatchDownloadMessage extends BaseMessage { action: MessageAction.BATCH_DOWNLOAD; payload: MediaMetadata[]; }
export interface MediaDetectedMessage extends BaseMessage { action: MessageAction.MEDIA_DETECTED; payload: { count: number; items: MediaMetadata[] }; }
export interface ToggleExtensionMessage extends BaseMessage { action: MessageAction.TOGGLE_EXTENSION; payload: { enabled: boolean }; }
export interface SaveSettingsMessage extends BaseMessage { action: MessageAction.SAVE_SETTINGS; payload: unknown; }
export interface UpdateSettingsMessage extends BaseMessage { action: MessageAction.UPDATE_SETTINGS; payload: unknown; }
export interface DownloadProgressMessage extends BaseMessage { action: MessageAction.DOWNLOAD_PROGRESS; payload: { downloadId: string; progress: number; item: DownloadItem }; }
export interface DownloadCompleteMessage extends BaseMessage { action: MessageAction.DOWNLOAD_COMPLETE; payload: { downloadId: string; savedPath: string; item: DownloadItem }; }
export interface DownloadErrorMessage extends BaseMessage { action: MessageAction.DOWNLOAD_ERROR; payload: { downloadId: string; error: string; item: DownloadItem }; }

export type ChromeMessage =
  | DownloadMediaMessage | BatchDownloadMessage | MediaDetectedMessage
  | ToggleExtensionMessage | SaveSettingsMessage | UpdateSettingsMessage
  | DownloadProgressMessage | DownloadCompleteMessage | DownloadErrorMessage | BaseMessage;

export interface MessageResponse<T = unknown> { success: boolean; data?: T; error?: string; }
