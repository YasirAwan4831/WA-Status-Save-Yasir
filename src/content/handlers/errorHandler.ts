import { logger } from '@shared/utils/logger';
import { showToast } from '../inject/injectToast';

export function handleContentError(error: unknown, context: string): void {
  const msg = error instanceof Error ? error.message : String(error);
  logger.error(`[${context}] ${msg}`);
  showToast('error', `Error: ${msg.slice(0, 60)}`);
}
