import { statusObserver } from '../observer/statusObserver';
import type { DetectedMedia } from '@shared/types/media.types';

export function getDetectedStatuses(): DetectedMedia[] {
  return statusObserver.getDetectedMedia();
}

export function clearDetectedStatuses(): void {
  // Restarting the observer resets the detected list
  statusObserver.stop();
  statusObserver.start();
}
