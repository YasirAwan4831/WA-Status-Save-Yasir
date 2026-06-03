import { useEffect } from 'react';
import { useSettingsStore } from '@popup/store/settingsStore';
import { Theme } from '@shared/types/settings.types';

export function useTheme(): void {
  const { settings } = useSettingsStore();
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === Theme.DARK) { root.classList.add('dark'); root.classList.remove('light'); }
    else if (settings.theme === Theme.LIGHT) { root.classList.add('light'); root.classList.remove('dark'); }
    else { root.classList.toggle('dark', window.matchMedia('(prefers-color-scheme: dark)').matches); }
  }, [settings.theme]);
}
