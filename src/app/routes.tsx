// routes.tsx — page routing map for the popup
import { HomePage }      from '@popup/pages/Home';
import { DownloadsPage } from '@popup/pages/Downloads';
import { HistoryPage }   from '@popup/pages/History';
import { SettingsPage }  from '@popup/pages/Settings';
import { AboutPage }     from '@popup/pages/About';
import type { PopupPage } from '@popup/store/appStore';

export const ROUTES: Record<PopupPage, React.ReactElement> = {
  home:      <HomePage />,
  downloads: <DownloadsPage />,
  history:   <HistoryPage />,
  settings:  <SettingsPage />,
  about:     <AboutPage />,
};
