# Architecture Guide

## Extension Contexts

### Background Service Worker (`src/background/`)
- Persistent MV3 service worker
- Routes all chrome.runtime.sendMessage calls
- Manages download queue (concurrent, batch, retry)
- Persists history & stats to chrome.storage.local

### Content Script (`src/content/`)
- Injected into `web.whatsapp.com`
- MutationObserver watches for blob: URLs
- Builds MediaMetadata from detected elements
- Injects save buttons and toasts into WhatsApp DOM

### Popup (`src/popup/`)
- React 18 SPA · 380×560px
- 5 pages with animated transitions (Framer Motion)
- State via Zustand (appStore, settingsStore, historyStore)

### Options Page (`src/options/`)
- Full-tab React page for advanced info

## Messaging Flow

```
Popup → sendMessage → Background → chrome.downloads.download
Content → sendMessage → Background → save to chrome.storage
Background → sendMessage (broadcast) → Content (settings update)
```

## Storage Schema

```
chrome.storage.local:
  wa_save_settings  → AppSettings
  wa_save_history   → DownloadHistory[]
  wa_save_stats     → DownloadStats
```
