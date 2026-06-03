export function truncate(str: string, max: number): string {
  return str.length <= max ? str : str.slice(0, max-3) + '...';
}
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
