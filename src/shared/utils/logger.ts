type Level = 'debug' | 'info' | 'warn' | 'error';
const PREFIX = '[WA-Save]';
const IS_DEV = process.env.NODE_ENV === 'development';

function log(level: Level, msg: string, data?: unknown): void {
  if (!IS_DEV && level === 'debug') return;
  const colors: Record<Level, string> = { debug:'color:#6e7681', info:'color:#25D366', warn:'color:#f59e0b', error:'color:#ef4444' };
  const method = level === 'debug' ? 'log' : level;
  const args: unknown[] = [`%c${PREFIX} [${level.toUpperCase()}] ${msg}`, colors[level]];
  if (data !== undefined) args.push(data);
  console[method](...args);
}

export const logger = {
  debug: (m: string, d?: unknown) => log('debug', m, d),
  info:  (m: string, d?: unknown) => log('info',  m, d),
  warn:  (m: string, d?: unknown) => log('warn',  m, d),
  error: (m: string, d?: unknown) => log('error', m, d),
};
