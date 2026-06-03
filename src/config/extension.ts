export const EXTENSION_CONFIG = {
  id: chrome.runtime.id,
  version: chrome.runtime.getManifest().version,
  name: chrome.runtime.getManifest().name,
} as const;
