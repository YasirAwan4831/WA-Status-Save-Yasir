// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debounce<T extends (...args: any[]) => unknown>(fn: T, ms: number): (...args: Parameters<T>) => void {
  let t: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>): void => {
    if (t) clearTimeout(t);
    t = setTimeout(() => { fn(...args); t = null; }, ms);
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function throttle<T extends (...args: any[]) => unknown>(fn: T, ms: number): (...args: Parameters<T>) => void {
  let last = 0;
  return (...args: Parameters<T>): void => { const now = Date.now(); if (now - last >= ms) { last = now; fn(...args); } };
}
