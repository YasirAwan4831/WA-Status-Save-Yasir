export function noop(): void { /* intentionally empty */ }
export function clsx(...classes: (string | boolean | undefined | null)[]): string { return classes.filter(Boolean).join(' '); }
export function groupBy<T>(arr: T[], key: keyof T): Record<string, T[]> {
  return arr.reduce((acc, item) => {
    const k = String(item[key]);
    (acc[k] = acc[k] ?? []).push(item);
    return acc;
  }, {} as Record<string, T[]>);
}
