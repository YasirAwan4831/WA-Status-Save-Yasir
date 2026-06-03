// Privacy-first: no external analytics. All tracking is local only.
import { logger } from '../utils/logger';

export const analyticsService = {
  track(event: string, data?: Record<string, unknown>): void {
    logger.debug(`[Analytics] ${event}`, data);
    // No external calls — privacy first
  },
};
