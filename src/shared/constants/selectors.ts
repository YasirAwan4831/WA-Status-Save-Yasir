export const WA_SELECTORS = {
  STATUS_IMAGE: 'img[src^="blob:"]',
  STATUS_VIDEO: 'video[src^="blob:"]',
  CONTACT_NAME: '[data-testid="conversation-info-header-chat-title"] span',
  APP_ROOT: '#app',
} as const;
