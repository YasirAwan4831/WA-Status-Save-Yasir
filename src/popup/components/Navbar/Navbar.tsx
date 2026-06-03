import { motion } from 'framer-motion';
import { Home, Download, History, Settings, Info } from 'lucide-react';
import { useAppStore } from '@popup/store/appStore';
import type { PopupPage } from '@popup/store/appStore';
import type { LucideIcon } from 'lucide-react';

const NAV: { id: PopupPage; icon: LucideIcon; label: string }[] = [
  { id: 'home',      icon: Home,     label: 'Home'      },
  { id: 'downloads', icon: Download, label: 'Downloads' },
  { id: 'history',   icon: History,  label: 'History'   },
  { id: 'settings',  icon: Settings, label: 'Settings'  },
  { id: 'about',     icon: Info,     label: 'About'     },
];

export function Navbar(): React.ReactElement {
  const { currentPage, navigateTo } = useAppStore();
  return (
    <nav className="flex items-center justify-around px-2 py-2 border-t"
      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
      {NAV.map(({ id, icon: Icon, label }) => {
        const active = currentPage === id;
        return (
          <button key={id} onClick={() => navigateTo(id)} aria-label={label}
            className="relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors"
            style={{ color: active ? 'var(--wa-green)' : 'var(--text-muted)' }}>
            {active && (
              <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-xl"
                style={{ background: 'var(--bg-active)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 35 }} />
            )}
            <span className="relative z-10"><Icon size={18} strokeWidth={active ? 2.5 : 2} /></span>
            <span className={`relative z-10 text-[9px] font-semibold tracking-wide transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
