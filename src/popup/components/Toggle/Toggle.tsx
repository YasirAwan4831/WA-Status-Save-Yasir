import { motion } from 'framer-motion';

interface ToggleProps { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean; size?: 'sm' | 'md'; }

export function Toggle({ checked, onChange, disabled = false, size = 'md' }: ToggleProps): React.ReactElement {
  const W = size === 'sm' ? 32 : 40, H = size === 'sm' ? 18 : 22, D = size === 'sm' ? 12 : 16, off = 3;
  return (
    <button type="button" role="switch" aria-checked={checked} disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex shrink-0 rounded-full transition-all duration-200 ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
      style={{ width: W, height: H, background: checked ? 'var(--wa-green)' : 'var(--bg-overlay)', border: checked ? 'none' : '1px solid var(--border-default)', boxShadow: checked ? '0 0 10px rgba(37,211,102,0.35)' : 'none' }}>
      <motion.span className="rounded-full bg-white shadow-sm"
        style={{ width: D, height: D, position: 'absolute', top: (H - D) / 2 }}
        animate={{ x: checked ? W - D - off : off }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
    </button>
  );
}
