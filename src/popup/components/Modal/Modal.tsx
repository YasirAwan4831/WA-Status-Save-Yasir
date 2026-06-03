import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface Props { isOpen: boolean; onClose: () => void; title?: string; children: React.ReactNode; }

export function Modal({ isOpen, onClose, title, children }: Props): React.ReactElement {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="absolute inset-0 z-40 bg-black/60 backdrop-blur-sm" />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1,   y: 0  }}
            exit={{   opacity: 0, scale: 0.9,  y: 10 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="absolute inset-x-4 top-1/2 -translate-y-1/2 z-50 rounded-2xl border shadow-2xl overflow-hidden"
            style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-default)' }}
          >
            {title && (
              <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{title}</h3>
                <button onClick={onClose} className="p-1 rounded-lg hover:opacity-70 transition-opacity" style={{ color: 'var(--text-muted)' }}>
                  <X size={14} />
                </button>
              </div>
            )}
            <div className="p-4">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
