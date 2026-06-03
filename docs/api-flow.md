# API / Message Flow

## Message Actions (enum MessageAction)

| Action | From | To | Purpose |
|---|---|---|---|
| DOWNLOAD_MEDIA | Content/Popup | Background | Download single media |
| BATCH_DOWNLOAD | Popup | Background | Download multiple items |
| MEDIA_DETECTED | Content | Background | Update badge count |
| GET_SETTINGS | Popup | Background | Load current settings |
| SAVE_SETTINGS | Popup | Background | Persist new settings |
| UPDATE_SETTINGS | Background | Content | Apply new settings |
| GET_DOWNLOAD_HISTORY | Popup | Background | Load history list |
| CLEAR_HISTORY | Popup | Background | Delete all history |
| GET_STATS | Popup | Background | Load stats object |
| OPEN_WHATSAPP | Popup | Background | Focus/open WA tab |
| PING | Any | Background | Health check |

## Download Flow

```
User clicks Save button (content script)
  → showToast('loading')
  → sendMessage(DOWNLOAD_MEDIA, metadata)
    → Background receives message
    → downloadManager.download(media)
      → queue item with status QUEUED
      → processQueue() picks it up
      → chrome.downloads.download(blobUrl, filename)
      → item.status = COMPLETED
      → saveHistory(item)
      → updateStats(item)
  → showToast('success')
```
