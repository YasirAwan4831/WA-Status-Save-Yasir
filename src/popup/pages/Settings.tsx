import { useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Power, Zap, Sparkles, Bell, Image, Video, RefreshCw } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useSettingsStore } from '@popup/store/settingsStore';
import { useAppStore } from '@popup/store/appStore';
import { Toggle } from '@popup/components/Toggle/Toggle';
import { NotificationLevel } from '@shared/types/settings.types';
import type { AppSettings } from '@shared/types/settings.types';

interface Row {
  icon: LucideIcon;
  label: string;
  desc: string;
  key: keyof AppSettings;
}

const ROWS: Row[] = [
  {
    icon: Power,
    label: 'Extension Active',
    desc: 'Enable or disable the extension',
    key: 'extensionEnabled',
  },
  {
    icon: Zap,
    label: 'Auto Download',
    desc: 'Automatically save detected statuses',
    key: 'autoDownload',
  },
  { icon: Sparkles, label: 'Animations', desc: 'Enable UI animations', key: 'animationsEnabled' },
  { icon: Image, label: 'Download Images', desc: 'Save image statuses', key: 'downloadImages' },
  { icon: Video, label: 'Download Videos', desc: 'Save video statuses', key: 'downloadVideos' },
  { icon: Bell, label: 'Sound Alerts', desc: 'Play sound on complete', key: 'soundEnabled' },
];

export function SettingsPage(): React.ReactElement {
  const {
    settings,
    isLoading,
    isSaving,
    loadSettings,
    updateSetting,
    saveSettings,
    resetSettings,
  } = useSettingsStore();
  const { showToast } = useAppStore();

  const load = useCallback(() => {
    void loadSettings();
  }, [loadSettings]);
  useEffect(() => {
    load();
  }, [load]);

  async function handleSave(): Promise<void> {
    await saveSettings();
    showToast('Settings saved!', 'success');
  }
  async function handleReset(): Promise<void> {
    resetSettings();
    await saveSettings();
    showToast('Settings reset', 'info');
  }

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Loading...
        </p>
      </div>
    );

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            Settings
          </h2>
          <button
            onClick={() => void handleReset()}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium hover:opacity-70 transition-opacity"
            style={{ color: 'var(--text-muted)' }}
          >
            <RefreshCw size={11} /> Reset
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
        {ROWS.map((row, i) => (
          <motion.div
            key={row.key}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-[var(--bg-hover)] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div
                className="flex items-center justify-center w-7 h-7 rounded-lg"
                style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
              >
                <row.icon size={14} />
              </div>
              <div>
                <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {row.label}
                </p>
                <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {row.desc}
                </p>
              </div>
            </div>
            <Toggle
              checked={Boolean(settings[row.key])}
              onChange={(v) => updateSetting(row.key, v as never)}
              size="sm"
            />
          </motion.div>
        ))}

        <div className="p-3 rounded-xl">
          <p
            className="text-xs font-semibold mb-2 flex items-center gap-2"
            style={{ color: 'var(--text-primary)' }}
          >
            <Bell size={13} style={{ color: 'var(--text-secondary)' }} /> Notification Level
          </p>
          <div className="flex gap-2">
            {(
              [
                { label: 'All', value: NotificationLevel.ALL },
                { label: 'Errors Only', value: NotificationLevel.ERRORS_ONLY },
                { label: 'None', value: NotificationLevel.NONE },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                onClick={() => updateSetting('notificationLevel', opt.value)}
                className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold transition-all"
                style={{
                  background:
                    settings.notificationLevel === opt.value
                      ? 'var(--wa-green)'
                      : 'var(--bg-elevated)',
                  color: settings.notificationLevel === opt.value ? '#fff' : 'var(--text-muted)',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 pb-4 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
        <button
          onClick={() => void handleSave()}
          disabled={isSaving}
          className="w-full py-2.5 rounded-xl text-white text-xs font-semibold transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{ background: 'var(--wa-green)', boxShadow: 'var(--shadow-glow)' }}
        >
          {isSaving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </div>
  );
}
