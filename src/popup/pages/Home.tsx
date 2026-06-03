import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Image, Video, Zap, Download, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAppStore } from '@popup/store/appStore';
import { useHistoryStore } from '@popup/store/historyStore';
import { useSettingsStore } from '@popup/store/settingsStore';
import { MessageAction } from '@shared/types/message.types';

export function HomePage(): React.ReactElement {
  const { navigateTo, showToast } = useAppStore();
  const { stats, loadStats } = useHistoryStore();
  const { settings } = useSettingsStore();
  const [isOnWA, setIsOnWA] = useState(false);
  const [checking, setChecking] = useState(true);

  const checkWA = useCallback(async () => {
    try { const t = await chrome.tabs.query({ url: 'https://web.whatsapp.com/*' }); setIsOnWA(t.length > 0); }
    catch { setIsOnWA(false); }
    finally { setChecking(false); }
  }, []);

  useEffect(() => { void loadStats(); void checkWA(); }, [loadStats, checkWA]);

  async function openWA(): Promise<void> {
    try { await chrome.runtime.sendMessage({ action: MessageAction.OPEN_WHATSAPP, timestamp: Date.now() }); window.close(); }
    catch { showToast('Failed to open WhatsApp', 'error'); }
  }

  const stats3 = [
    { label: 'Total', value: stats.totalDownloaded, icon: Download, color: 'var(--wa-green)' },
    { label: 'Images', value: stats.totalImages,    icon: Image,    color: '#34d399' },
    { label: 'Videos', value: stats.totalVideos,    icon: Video,    color: '#60a5fa' },
  ];

  return (
    <div className="flex flex-col h-full px-4 py-4 overflow-y-auto">
      {/* Header */}
      <motion.div initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-bold flex items-center gap-2">
            <span className="text-2xl">💬</span>
            <span className="gradient-text">WA Status Save</span>
          </h1>
          <p className="text-xs mt-0.5" style={{ color:'var(--text-muted)' }}>by Yasir · v1.0.0</p>
        </div>
        <span className="stat-badge">
          <span className={`w-1.5 h-1.5 rounded-full ${settings.extensionEnabled ? 'animate-pulse' : ''}`}
            style={{ background: settings.extensionEnabled ? 'var(--wa-green)' : '#6b7280' }} />
          {settings.extensionEnabled ? 'Active' : 'Paused'}
        </span>
      </motion.div>

      {/* WhatsApp Status */}
      <motion.div initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
        className="flex items-center justify-between p-3.5 rounded-xl mb-4 border"
        style={{ background: isOnWA ? 'var(--bg-active)' : 'var(--bg-elevated)', borderColor: isOnWA ? 'var(--border-accent)' : 'var(--border-subtle)' }}>
        <div className="flex items-center gap-2.5">
          {checking
            ? <div className="w-8 h-8 rounded-lg shimmer-bg" />
            : isOnWA
              ? <CheckCircle2 size={18} style={{ color:'var(--wa-green)' }} />
              : <AlertCircle  size={18} className="text-amber-400" />
          }
          <div>
            <p className="text-xs font-semibold" style={{ color:'var(--text-primary)' }}>
              {isOnWA ? 'WhatsApp Web is open' : 'WhatsApp Web not open'}
            </p>
            <p className="text-[11px]" style={{ color:'var(--text-muted)' }}>
              {isOnWA ? 'View a status to start saving' : 'Click to launch it'}
            </p>
          </div>
        </div>
        {!isOnWA && (
          <button onClick={() => void openWA()}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-white text-xs font-semibold transition-colors hover:opacity-90"
            style={{ background:'var(--wa-green)' }}>
            Open <ExternalLink size={11} />
          </button>
        )}
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.15 }}
        className="grid grid-cols-3 gap-2 mb-4">
        {stats3.map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} transition={{ delay:0.15+i*0.05 }}
            className="flex flex-col items-center p-3 rounded-xl border"
            style={{ background:'var(--bg-elevated)', borderColor:'var(--border-subtle)' }}>
            <s.icon size={15} style={{ color:s.color, marginBottom:6 }} />
            <span className="text-lg font-bold" style={{ color:'var(--text-primary)' }}>{s.value}</span>
            <span className="text-[10px] font-medium" style={{ color:'var(--text-muted)' }}>{s.label}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }} className="space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-widest px-1" style={{ color:'var(--text-muted)' }}>Quick Actions</p>
        {[
          { icon:Zap,      label:'Auto Download', desc:'Save statuses automatically', badge: settings.autoDownload ? 'On' : 'Off', active:settings.autoDownload, fn:()=>navigateTo('settings') },
          { icon:Download, label:'History',        desc:`${stats.totalDownloaded} items saved`, badge:null, active:false, fn:()=>navigateTo('history') },
        ].map((item, i) => (
          <button key={i} onClick={item.fn}
            className="w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-200"
            style={{ background:'var(--bg-elevated)', borderColor:'var(--border-subtle)' }}>
            <div className="flex items-center justify-center w-8 h-8 rounded-lg" style={{ background:'var(--bg-overlay)', color:'var(--text-secondary)' }}>
              <item.icon size={15} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold" style={{ color:'var(--text-primary)' }}>{item.label}</p>
              <p className="text-[11px]" style={{ color:'var(--text-muted)' }}>{item.desc}</p>
            </div>
            {item.badge && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: item.active ? 'var(--bg-active)' : 'var(--bg-overlay)', color: item.active ? 'var(--wa-green)' : 'var(--text-muted)' }}>
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </motion.div>
    </div>
  );
}
