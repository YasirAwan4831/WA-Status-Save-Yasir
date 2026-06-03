import { logger } from './logger';

export async function retry<T>(fn: () => Promise<T>, maxRetries = 3, delay = 1000): Promise<T> {
  let lastErr: Error = new Error('Unknown');
  for (let i = 0; i <= maxRetries; i++) {
    try { return await fn(); }
    catch (e) {
      lastErr = e instanceof Error ? e : new Error(String(e));
      if (i < maxRetries) { logger.warn(`Retry ${i+1}/${maxRetries}`); await sleep(delay * Math.pow(2, i)); }
    }
  }
  throw lastErr;
}

export function sleep(ms: number): Promise<void> { return new Promise(r => setTimeout(r, ms)); }
