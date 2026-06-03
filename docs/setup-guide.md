# Setup Guide

## Requirements
- Node.js 18+
- npm 8+
- Google Chrome 112+

## Steps

### 1. Install
```bash
npm install
```

### 2. Build
```bash
npm run build
```

### 3. Load Extension
1. Go to `chrome://extensions`
2. Enable Developer Mode
3. Click Load Unpacked
4. Select the `dist/` folder

### 4. Add Icons
Place PNG icons in `public/icons/`:
- `icon-16.png` (16×16)
- `icon-32.png` (32×32)
- `icon-48.png` (48×48)
- `icon-128.png` (128×128)
- `logo.png` (any size, used in UI)

You can use any online icon generator or design tool.
Recommended: Use the WhatsApp green (#25D366) as the primary color.

### 5. Use
1. Open WhatsApp Web
2. Click any Status
3. Hit the Save button that appears
