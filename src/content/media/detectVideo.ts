export function detectBlobVideos(): HTMLVideoElement[] {
  return Array.from(document.querySelectorAll<HTMLVideoElement>('video[src^="blob:"]'));
}
