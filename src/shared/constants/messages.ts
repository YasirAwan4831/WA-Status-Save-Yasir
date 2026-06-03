export const MESSAGES = {
  DOWNLOAD: {
    SUCCESS: 'Status saved! 🎉', ERROR: 'Failed to save. Try again.',
    STARTED: 'Downloading...', BATCH: (n: number): string => `Downloading ${n} statuses...`,
  },
  ERRORS: {
    NOT_ON_WHATSAPP: 'Open WhatsApp Web first.',
    DISABLED: 'Extension is disabled.',
    FAILED: 'Download failed. Media may be unavailable.',
  },
  SETTINGS: { SAVED: 'Settings saved.', RESET: 'Settings reset.' },
  HISTORY: { CLEARED: 'History cleared.', EMPTY: 'No history yet.' },
} as const;
