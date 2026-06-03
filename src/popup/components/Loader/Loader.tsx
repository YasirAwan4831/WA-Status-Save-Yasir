import { motion } from 'framer-motion';

export function Loader({ size = 24 }: { size?: number }): React.ReactElement {
  return (
    <motion.div
      style={{ width: size, height: size }}
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="var(--wa-green)" strokeWidth="2.5" opacity="0.2" />
        <path d="M12 2a10 10 0 0 1 10 10" stroke="var(--wa-green)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

export function SkeletonCard(): React.ReactElement {
  return (
    <div
      className="flex items-center gap-3 p-3 rounded-xl border"
      style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
    >
      <div className="w-11 h-11 rounded-lg shimmer-bg flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-2.5 rounded shimmer-bg w-3/4" />
        <div className="h-2 rounded shimmer-bg w-1/2" />
      </div>
    </div>
  );
}
