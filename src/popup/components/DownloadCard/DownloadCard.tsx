import { motion } from 'framer-motion';
import { Image, Video, Clock } from 'lucide-react';
import type { DownloadHistory } from '@shared/types/download.types';
import { MediaType } from '@shared/types/media.types';
import { formatRelativeTime, formatFileSize } from '@shared/utils/validators';

export function DownloadCard({ item, index = 0 }: { item: DownloadHistory; index?: number }): React.ReactElement {
  const isImg = item.type === MediaType.IMAGE;
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}
      className="flex items-center gap-3 p-3 rounded-xl border transition-colors"
      style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
      <div className={`flex-shrink-0 w-11 h-11 rounded-lg flex items-center justify-center overflow-hidden ${isImg ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'}`}>
        {item.thumbnailUrl
          ? <img src={item.thumbnailUrl} alt="" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          : isImg ? <Image size={18} /> : <Video size={18} />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{item.filename}</p>
        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
          <span className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            <Clock size={10} />{formatRelativeTime(item.downloadedAt)}
          </span>
          {item.fileSize !== undefined && item.fileSize > 0 && <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>· {formatFileSize(item.fileSize)}</span>}
          {item.contactName && <span className="text-[11px] truncate max-w-[80px]" style={{ color: 'var(--wa-green)' }}>· {item.contactName}</span>}
        </div>
      </div>
    </motion.div>
  );
}
