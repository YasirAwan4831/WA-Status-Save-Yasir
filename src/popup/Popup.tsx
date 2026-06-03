import { useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MainLayout } from '@popup/layouts/MainLayout';
import { useAppStore } from '@popup/store/appStore';
import { useSettingsStore } from '@popup/store/settingsStore';
import { HomePage }      from '@popup/pages/Home';
import { DownloadsPage } from '@popup/pages/Downloads';
import { HistoryPage }   from '@popup/pages/History';
import { SettingsPage }  from '@popup/pages/Settings';
import { AboutPage }     from '@popup/pages/About';

const VARIANTS = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -4 },
};

export function Popup(): React.ReactElement {
  const { currentPage } = useAppStore();
  const { loadSettings } = useSettingsStore();
  const load = useCallback(() => { void loadSettings(); }, [loadSettings]);
  useEffect(() => { load(); }, [load]);

  const pages: Record<string, React.ReactElement> = {
    home:      <HomePage />,
    downloads: <DownloadsPage />,
    history:   <HistoryPage />,
    settings:  <SettingsPage />,
    about:     <AboutPage />,
  };

  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        <motion.div key={currentPage} variants={VARIANTS}
          initial="initial" animate="animate" exit="exit"
          transition={{ duration: 0.16, ease: [0.4, 0, 0.2, 1] }}
          className="h-full">
          {pages[currentPage] ?? <HomePage />}
        </motion.div>
      </AnimatePresence>
    </MainLayout>
  );
}
