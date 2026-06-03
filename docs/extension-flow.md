# Extension Flow

## Startup Sequence

1. Chrome loads extension → background.ts starts
2. setupMessageHandler() registers chrome.runtime.onMessage listener
3. setupContextMenus() adds right-click menu items
4. User visits web.whatsapp.com → content.ts injected
5. content.ts loads settings from chrome.storage.local
6. If extensionEnabled=true → statusObserver.start()
7. MutationObserver watches document.body for blob: URLs
8. On status view → images/videos detected → buttons injected

## Popup Startup

1. User clicks extension icon → popup.html loaded
2. React mounts → Popup.tsx renders
3. loadSettings() called → fetches from background
4. Home page displays with current stats & WA status

## Settings Sync

1. User changes setting in popup → updateSetting() in Zustand
2. User clicks Save → saveSettings() → sendMessage(SAVE_SETTINGS)
3. Background saves to chrome.storage.local
4. Background broadcasts UPDATE_SETTINGS to all WA tabs
5. Content script receives → updates observer behavior
