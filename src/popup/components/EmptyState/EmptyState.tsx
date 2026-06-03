import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface Props { icon: LucideIcon; title: string; description: string; action?: React.ReactNode; }

export function EmptyState({ icon: Icon, title, description, action }: Props): React.ReactElement {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center h-full py-10 px-6 text-center"
    >
      <div className="flex items-center justify-center w-14 h-14 rounded-2xl mb-4 border"
        style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
        <Icon size={26} style={{ color: 'var(--text-muted)' }} strokeWidth={1.5} />
      </div>
      <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      <p className="text-xs leading-relaxed max-w-[200px]" style={{ color: 'var(--text-muted)' }}>{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </motion.div>
  );
}
