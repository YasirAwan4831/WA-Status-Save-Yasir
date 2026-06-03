export function detectBlobImages(): HTMLImageElement[] {
  return Array.from(document.querySelectorAll<HTMLImageElement>('img[src^="blob:"]'));
}
