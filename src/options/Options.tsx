import React from 'react';
import ReactDOM from 'react-dom/client';
import './options.css';

function Options(): React.ReactElement {
  return (
    <div className="options-root">
      <div className="options-container">
        <header className="options-header">
          <div className="options-logo">
            <span>💬</span>
            <div>
              <h1>WA Status Save</h1>
              <p>Extension Options · by Yasir</p>
            </div>
          </div>
        </header>

        <main className="options-main">
          <div className="options-card">
            <h2>How to Use</h2>
            <ol>
              <li>Open <strong>WhatsApp Web</strong> at web.whatsapp.com</li>
              <li>Go to the <strong>Status</strong> tab in the left sidebar</li>
              <li>Click any contact&apos;s status to view it</li>
              <li>A <strong>Save button</strong> appears — click it to download</li>
              <li>Files saved to <strong>Downloads/WA-Statuses/</strong></li>
            </ol>
          </div>

          <div className="options-card">
            <h2>Permissions</h2>
            <ul>
              <li><strong>downloads</strong> — Save files to your device</li>
              <li><strong>storage</strong> — Store settings &amp; history locally</li>
              <li><strong>activeTab</strong> — Detect the active WhatsApp tab</li>
              <li><strong>scripting</strong> — Inject save button into WhatsApp</li>
              <li><strong>tabs</strong> — Open WhatsApp Web tab</li>
            </ul>
          </div>

          <div className="options-card options-card--accent">
            <h2>Privacy</h2>
            <p>
              WA Status Save operates 100% locally. No data is sent to any server.
              Your WhatsApp data and download history remain private,
              stored only in your browser&apos;s local storage.
            </p>
          </div>
        </main>

        <footer className="options-footer">
          WA Status Save v1.0.0 · MIT License · Made with ❤️ by Yasir
        </footer>
      </div>
    </div>
  );
}

// Render when loaded as entry point
const root = document.getElementById('root');
if (root) {
  ReactDOM.createRoot(root).render(<React.StrictMode><Options /></React.StrictMode>);
}

export default Options;
