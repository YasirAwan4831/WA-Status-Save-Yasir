import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useAppStore } from '@popup/store/appStore';

export function ToastContainer(): React.ReactElement {
  const { toastMsg, toastType, dismissToast } = useAppStore();
  const icons = {
    success: <CheckCircle size={13} style={{ color: 'var(--wa-green)' }} />,
    error:   <XCircle    size={13} className="text-red-400" />,
    info:    <Info       size={13} className="text-blue-400" />,
  };
  return (
    <AnimatePresence>
      {toastMsg && (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.95 }}
          animate={{ opacity: 1, y: 0,  scale: 1 }}
          exit={{   opacity: 0, y: 8,   scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="absolute bottom-[72px] left-3 right-3 z-50 flex items-center gap-2.5 p-3 rounded-xl border shadow-lg"
          style={{ background: 'var(--bg-overlay)', borderColor: 'var(--border-default)' }}
        >
          {icons[toastType]}
          <span className="flex-1 text-xs font-medium" style={{ color: 'var(--text-primary)' }}>{toastMsg}</span>
          <button onClick={dismissToast} style={{ color: 'var(--text-muted)' }} className="hover:opacity-70 transition-opacity">
            <X size={12} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
