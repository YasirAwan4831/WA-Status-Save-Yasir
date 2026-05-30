<div align="center">

<img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/chrome/chrome-original.svg" width="140" alt="WA Status Save Yasir"/>

#  WhatsApp Status Save Yasir

### Production-Grade WhatsApp Web Status Downloader Chrome Extension


<p align="center">
<img src="https://readme-typing-svg.demolab.com?font=Poppins&weight=600&size=22&duration=3000&pause=1000&color=25D366&center=true&vCenter=true&width=650&lines=Download+Image+%26+Video+Statuses;Batch+Download+Support;Automatic+Status+Saving;Modern+Dark+Mode+Experience;Built+with+React+%2B+TypeScript+%2B+Vite;Powered+by+Chrome+Manifest+V3" alt="Typing SVG" />
</p>

</div>


Download WhatsApp Web image and video statuses with a modern, fast, and enterprise-level Chrome Extension built using React, TypeScript, Vite, and Manifest V3.

![Version](https://img.shields.io/badge/version-1.0.0-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge\&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?style=for-the-badge\&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=for-the-badge\&logo=vite)
![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-green?style=for-the-badge\&logo=googlechrome)
![License](https://img.shields.io/badge/License-MIT-orange?style=for-the-badge)

---

### ⚡ Fast • Modern • Secure • Scalable

</div>

---

## ✨ Overview

**WA Status Save Yasir** is a professional Chrome Extension designed to seamlessly download WhatsApp Web statuses directly from your browser.

Built with a modern frontend stack and enterprise-grade architecture, it provides a smooth user experience while maintaining high performance, security, and scalability.

---

## 🎯 Features

### 📥 Status Downloads

* Download Image Statuses
* Download Video Statuses
* One-Click Download
* High-Quality Media Support
* Automatic File Naming

### 📦 Batch Downloads

* Download Multiple Statuses
* Bulk Selection Support
* Queue-Based Download Management
* Smart Progress Tracking

### ⚡ Auto Download

* Detect New Statuses Automatically
* Auto Save Images
* Auto Save Videos
* Background Download Processing

### 📜 Download History

* Track Downloaded Files
* Search Download Records
* Download Statistics
* Quick Re-download Support

### 🌙 Modern UI

* Beautiful Dashboard
* Dark Mode Support
* Responsive Layout
* Smooth Animations
* Material Design Inspired Components

### 🔐 Security & Performance

* Manifest V3 Architecture
* Optimized Resource Usage
* Secure Permissions Handling
* Background Service Workers
* Chrome Storage Sync

---

## 🛠️ Tech Stack

| Technology           | Purpose             |
| -------------------- | ------------------- |
| React                | User Interface      |
| TypeScript           | Type Safety         |
| Vite                 | Build Tool          |
| Chrome Extension API | Browser Integration |
| Manifest V3          | Extension Framework |
| CSS3 / Tailwind CSS  | Styling             |
| Chrome Storage API   | Data Persistence    |
| Chrome Downloads API | File Downloads      |

---

## 🏗️ Enterprise Architecture

```text
WA-Status-Save-Yasir/
│
├── public/
│   │
│   ├── manifest.json
│   │
│   ├── icons/
│   │   ├── icon-16.png
│   │   ├── icon-32.png
│   │   ├── icon-48.png
│   │   ├── icon-128.png
│   │   └── logo.png
│   │
│   ├── assets/
│   │   ├── sounds/
│   │   │   ├── success.mp3
│   │   │   └── error.mp3
│   │   │
│   │   ├── animations/
│   │   │   ├── loading.json
│   │   │   └── success.json
│   │   │
│   │   └── images/
│   │       ├── empty-state.png
│   │       └── banner.png
│
│
├── src/
│   │
│   ├── app/
│   │   ├── App.tsx
│   │   ├── providers.tsx
│   │   └── routes.tsx
│   │
│   │
│   ├── background/
│   │   ├── background.ts
│   │   ├── messageHandler.ts
│   │   ├── downloadManager.ts
│   │   ├── notificationManager.ts
│   │   ├── tabManager.ts
│   │   └── eventListeners.ts
│   │
│   │
│   ├── content/
│   │   ├── content.ts
│   │   │
│   │   ├── observer/
│   │   │   ├── statusObserver.ts
│   │   │   ├── domWatcher.ts
│   │   │   └── mutationHandler.ts
│   │   │
│   │   ├── inject/
│   │   │   ├── injectDownloadButton.ts
│   │   │   ├── injectToast.ts
│   │   │   ├── injectLoader.ts
│   │   │   └── injectMenu.ts
│   │   │
│   │   ├── media/
│   │   │   ├── detectImage.ts
│   │   │   ├── detectVideo.ts
│   │   │   ├── extractMediaUrl.ts
│   │   │   ├── blobConverter.ts
│   │   │   └── mediaMetadata.ts
│   │   │
│   │   ├── downloader/
│   │   │   ├── downloadImage.ts
│   │   │   ├── downloadVideo.ts
│   │   │   ├── batchDownloader.ts
│   │   │   └── autoDownloader.ts
│   │   │
│   │   ├── handlers/
│   │   │   ├── clickHandler.ts
│   │   │   ├── statusHandler.ts
│   │   │   └── errorHandler.ts
│   │   │
│   │   └── styles/
│   │       ├── injected.css
│   │       ├── button.css
│   │       └── toast.css
│   │
│   │
│   ├── popup/
│   │   ├── main.tsx
│   │   ├── Popup.tsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Downloads.tsx
│   │   │   ├── Settings.tsx
│   │   │   ├── About.tsx
│   │   │   └── History.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   └── navbar.module.css
│   │   │   │
│   │   │   ├── Toggle/
│   │   │   │   ├── Toggle.tsx
│   │   │   │   └── toggle.module.css
│   │   │   │
│   │   │   ├── DownloadCard/
│   │   │   │   ├── DownloadCard.tsx
│   │   │   │   └── download-card.module.css
│   │   │   │
│   │   │   ├── EmptyState/
│   │   │   │   └── EmptyState.tsx
│   │   │   │
│   │   │   ├── Loader/
│   │   │   │   └── Loader.tsx
│   │   │   │
│   │   │   ├── Toast/
│   │   │   │   └── Toast.tsx
│   │   │   │
│   │   │   └── Modal/
│   │   │       └── Modal.tsx
│   │   │
│   │   ├── hooks/
│   │   │   ├── useStorage.ts
│   │   │   ├── useDownloads.ts
│   │   │   ├── useTheme.ts
│   │   │   └── useExtension.ts
│   │   │
│   │   ├── store/
│   │   │   ├── appStore.ts
│   │   │   ├── settingsStore.ts
│   │   │   └── historyStore.ts
│   │   │
│   │   ├── services/
│   │   │   ├── chromeService.ts
│   │   │   ├── downloadService.ts
│   │   │   ├── storageService.ts
│   │   │   └── messagingService.ts
│   │   │
│   │   ├── layouts/
│   │   │   └── MainLayout.tsx
│   │   │
│   │   └── styles/
│   │       ├── popup.css
│   │       ├── theme.css
│   │       └── globals.css
│   │
│   │
│   ├── options/
│   │   ├── Options.tsx
│   │   ├── main.tsx
│   │   └── options.css
│   │
│   │
│   ├── shared/
│   │   │
│   │   ├── constants/
│   │   │   ├── selectors.ts
│   │   │   ├── routes.ts
│   │   │   ├── messages.ts
│   │   │   ├── permissions.ts
│   │   │   └── config.ts
│   │   │
│   │   ├── types/
│   │   │   ├── media.types.ts
│   │   │   ├── download.types.ts
│   │   │   ├── chrome.types.ts
│   │   │   ├── message.types.ts
│   │   │   └── settings.types.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── logger.ts
│   │   │   ├── formatter.ts
│   │   │   ├── generateFilename.ts
│   │   │   ├── date.ts
│   │   │   ├── debounce.ts
│   │   │   ├── throttle.ts
│   │   │   ├── retry.ts
│   │   │   └── validators.ts
│   │   │
│   │   ├── storage/
│   │   │   ├── chromeStorage.ts
│   │   │   ├── localStorage.ts
│   │   │   └── indexedDB.ts
│   │   │
│   │   ├── hooks/
│   │   │   ├── useDebounce.ts
│   │   │   └── useThrottle.ts
│   │   │
│   │   └── services/
│   │       ├── analyticsService.ts
│   │       └── cacheService.ts
│   │
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── variables.css
│   │   ├── animations.css
│   │   ├── scrollbar.css
│   │   └── tailwind.css
│   │
│   │
│   ├── lib/
│   │   ├── chrome.ts
│   │   ├── storage.ts
│   │   └── helpers.ts
│   │
│   │
│   ├── config/
│   │   ├── env.ts
│   │   ├── extension.ts
│   │   └── theme.ts
│   │
│   │
│   └── main.tsx
│
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
│
├── docs/
│   ├── architecture.md
│   ├── api-flow.md
│   ├── extension-flow.md
│   └── setup-guide.md
│
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
│
├── .vscode/
│   ├── settings.json
│   └── extensions.json
│
│
├── .env
├── .env.development
├── .env.production
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── prettier.config.js
├── .gitignore
├── README.md
└── LICENSE
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/your-username/WA-Status-Save-Yasir.git
```

### Navigate

```bash
cd WA-Status-Save-Yasir
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build Production Version

```bash
npm run build
```

---

## 🔧 Load Extension in Chrome

1. Open Chrome Browser
2. Navigate to:

```text
chrome://extensions
```

3. Enable Developer Mode
4. Click **Load Unpacked**
5. Select the generated `dist` folder

Extension is now ready to use.

---

## 📱 Usage

### Download Single Status

1. Open WhatsApp Web
2. View a Status
3. Click Download Button
4. File Saved Instantly

### Batch Download

1. Select Multiple Statuses
2. Click Batch Download
3. Wait for Queue Completion

### Auto Download

1. Open Settings
2. Enable Auto Download
3. New Statuses Will Save Automatically

---

## 🌙 Dark Mode

Modern dark theme optimized for:

* Eye Comfort
* Reduced Strain
* Better Night Usage
* Premium Appearance

---

## 📊 Download History

Track every downloaded file with:

* File Name
* Download Time
* Media Type
* Download Status
* Re-download Option

---

## 🔐 Required Permissions

```json
{
  "downloads": true,
  "storage": true,
  "tabs": true,
  "activeTab": true,
  "scripting": true
}
```

---

## ⚡ Performance Highlights

* Fast Status Detection
* Lightweight Bundle Size
* Optimized React Rendering
* Efficient Memory Usage
* Background Service Worker Processing

---

## 📸 Screenshots

Add your screenshots here:

```text
docs/screenshots/dashboard.png
docs/screenshots/dark-mode.png
docs/screenshots/download-history.png
docs/screenshots/settings.png
```

---

## 🤝 Contributing

Contributions are welcome.

```bash
Fork Repository
Create Feature Branch
Commit Changes
Push Branch
Create Pull Request
```

---

## 🐛 Bug Reports

If you discover a bug:

1. Create an Issue
2. Provide Steps to Reproduce
3. Include Screenshots
4. Submit Logs if Available

---

## 📄 License

This project is licensed under the MIT License.

---

## 👤 About the Developer

<div align="center">

<!-- REPLACE THE PLACEHOLDERS BELOW WITH YOUR ACTUAL DETAILS -->


| Platform | Link |
|:---|:---|
| 🌐 **Portfolio** | [yasirawaninfo.vercel.app](https://yasirawaninfo.vercel.app/) |
| 💼 **LinkedIn** | [linkedin.com/in/yasirawan4831](https://linkedin.com/in/yasirawan4831) |
| ▶️ **YouTube** | [youtube.com/@YasirTech-t1d](https://www.youtube.com/@YasirTech-t1d) |
| 🐙 **GitHub** | [github.com/YasirAwan4831](https://github.com/YasirAwan4831) |
| 🐦 **X (Twitter)** | [x.com/yasirawan4831](https://x.com/yasirawan4831) |
| 📸 **Instagram** | [instagram.com/yasirawan4831](https://instagram.com/yasirawan4831) |
| 🔗 **Linktree** | [yasirawan4831.github.io/futuristic-links-dashboard](https://yasirawan4831.github.io/futuristic-links-dashboard/) |
| 📧 **Email** | my3154831409@gmail.com |

<!-- BADGES — REPLACE YOUR_USERNAME WITH YOUR ACTUAL GITHUB USERNAME -->
<!--
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin)](YOUR_LINKEDIN_URL)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github)](https://github.com/YOUR_USERNAME)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-6366F1?style=for-the-badge&logo=vercel)](YOUR_PORTFOLIO_URL)
-->

</div>



---

<div align="center">

### ⭐ If you like this project, don't forget to give it a Star ⭐

---

<div align="center">

<img
src="https://capsule-render.vercel.app/api?type=waving&color=0:25D366,100:075E54&height=160&section=footer&text=WA%20Status%20Save%20Yasir&fontSize=34&fontColor=ffffff&animation=twinkling&fontAlignY=68&desc=Built%20with%20React%20•%20TypeScript%20•%20Manifest%20V3&descAlignY=88&descSize=14"
/>

</div>
