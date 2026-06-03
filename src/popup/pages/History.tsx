import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Search, Trash2, History } from 'lucide-react';
import { useHistoryStore } from '@popup/store/historyStore';
import { useAppStore } from '@popup/store/appStore';
import { DownloadCard } from '@popup/components/DownloadCard/DownloadCard';
import { EmptyState } from '@popup/components/EmptyState/EmptyState';
import { SkeletonCard } from '@popup/components/Loader/Loader';
import { Modal } from '@popup/components/Modal/Modal';

export function HistoryPage(): React.ReactElement {
  const { isLoading, searchQuery, loadHistory, clearHistory, setSearchQuery, getFiltered } = useHistoryStore();
  const { showToast } = useAppStore();
  const [showClear, setShowClear] = useState(false);

  const load = useCallback(() => { void loadHistory(); }, [loadHistory]);
  useEffect(() => { load(); }, [load]);

  const filtered = getFiltered();

  async function handleClear(): Promise<void> {
    await clearHistory(); setShowClear(false); showToast('History cleared', 'success');
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-3 border-b" style={{ borderColor:'var(--border-subtle)' }}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold" style={{ color:'var(--text-primary)' }}>Download History</h2>
          <button onClick={() => setShowClear(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-red-400 hover:bg-red-500/10 transition-colors">
            <Trash2 size={11}/> Clear
          </button>
        </div>
        <div className="relative">
          <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color:'var(--text-muted)' }}/>
          <input type="text" placeholder="Search downloads..." value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border outline-none transition-colors"
            style={{ background:'var(--bg-elevated)', borderColor:'var(--border-subtle)', color:'var(--text-primary)' }}/>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          : filtered.length === 0
            ? <EmptyState icon={History} title={searchQuery ? 'No results' : 'No history yet'}
                description={searchQuery ? 'Try a different search.' : 'Downloaded statuses appear here.'}/>
            : (
              <>
                {searchQuery && (
                  <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} className="text-xs" style={{ color:'var(--text-muted)' }}>
                    {filtered.length} result{filtered.length !== 1 ? 's' : ''}
                  </motion.p>
                )}
                {filtered.map((item, i) => <DownloadCard key={item.id} item={item} index={i}/>)}
              </>
            )
        }
      </div>

      <Modal isOpen={showClear} onClose={() => setShowClear(false)} title="Clear History">
        <p className="text-sm mb-4" style={{ color:'var(--text-secondary)' }}>Are you sure? This cannot be undone.</p>
        <div className="flex gap-2">
          <button onClick={() => setShowClear(false)}
            className="flex-1 py-2 rounded-xl border text-xs font-semibold"
            style={{ borderColor:'var(--border-default)', color:'var(--text-secondary)' }}>Cancel</button>
          <button onClick={() => void handleClear()}
            className="flex-1 py-2 rounded-xl bg-red-500 text-xs font-semibold text-white hover:bg-red-600 transition-colors">Clear All</button>
        </div>
      </Modal>
    </div>
  );
}
