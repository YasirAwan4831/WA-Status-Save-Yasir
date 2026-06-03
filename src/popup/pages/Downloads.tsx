import { useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Image, Video, Download, FolderOpen } from 'lucide-react';
import { useHistoryStore } from '@popup/store/historyStore';
import { EmptyState } from '@popup/components/EmptyState/EmptyState';
import { MediaType } from '@shared/types/media.types';
import { formatRelativeTime, formatFileSize } from '@shared/utils/validators';

export function DownloadsPage(): React.ReactElement {
  const { history, stats, loadHistory, loadStats } = useHistoryStore();

  const load = useCallback(async () => { await Promise.all([loadHistory(), loadStats()]); }, [loadHistory, loadStats]);
  useEffect(() => { void load(); }, [load]);

  const recent = history.slice(0, 12);

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-3 border-b" style={{ borderColor:'var(--border-subtle)' }}>
        <h2 className="text-sm font-bold" style={{ color:'var(--text-primary)' }}>Downloads</h2>
        <p className="text-xs mt-0.5" style={{ color:'var(--text-muted)' }}>
          {stats.totalDownloaded} total · {formatFileSize(stats.totalSize)} saved
        </p>
      </div>

      {stats.totalDownloaded > 0 && (
        <div className="flex gap-2 px-4 py-3">
          {[
            { label:'Images', value:stats.totalImages, icon:Image, color:'text-emerald-400', bg:'bg-emerald-500/10' },
            { label:'Videos', value:stats.totalVideos, icon:Video, color:'text-blue-400',    bg:'bg-blue-500/10'    },
          ].map((s) => (
            <div key={s.label} className="flex-1 flex items-center gap-2 p-2.5 rounded-xl border"
              style={{ background:'var(--bg-elevated)', borderColor:'var(--border-subtle)' }}>
              <div className={`p-1.5 rounded-lg ${s.bg}`}><s.icon size={13} className={s.color} /></div>
              <div>
                <p className="text-sm font-bold" style={{ color:'var(--text-primary)' }}>{s.value}</p>
                <p className="text-[10px]" style={{ color:'var(--text-muted)' }}>{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {recent.length === 0
          ? <EmptyState icon={Download} title="No downloads yet" description="Save WhatsApp statuses and they'll appear here." />
          : (
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color:'var(--text-muted)' }}>Recent</p>
              {recent.map((item, i) => (
                <motion.div key={item.id} initial={{ opacity:0, y:5 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.03 }}
                  className="flex items-center gap-3 p-3 rounded-xl border"
                  style={{ background:'var(--bg-elevated)', borderColor:'var(--border-subtle)' }}>
                  <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${item.type===MediaType.IMAGE?'bg-emerald-500/10 text-emerald-400':'bg-blue-500/10 text-blue-400'}`}>
                    {item.type === MediaType.IMAGE ? <Image size={17}/> : <Video size={17}/>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate" style={{ color:'var(--text-primary)' }}>{item.filename}</p>
                    <p className="text-[11px]" style={{ color:'var(--text-muted)' }}>
                      {formatRelativeTime(item.downloadedAt)}{item.fileSize ? ` · ${formatFileSize(item.fileSize)}` : ''}
                    </p>
                  </div>
                  <FolderOpen size={13} style={{ color:'var(--text-muted)' }} className="flex-shrink-0"/>
                </motion.div>
              ))}
            </div>
          )
        }
      </div>
    </div>
  );
}
