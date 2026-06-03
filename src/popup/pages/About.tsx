import { motion } from 'framer-motion';
import { Zap, Shield, Globe, Heart, Star } from 'lucide-react';

const FEATURES = [
  { icon: Zap,    label: 'Fast Detection',  desc: 'Instant via MutationObserver' },
  { icon: Shield, label: 'Privacy First',   desc: 'No data sent anywhere. 100% local.' },
  { icon: Globe,  label: 'Works Offline',   desc: 'Files stored on your device only' },
];

const STACK = ['React 18','TypeScript','Vite','Zustand','Framer Motion','Tailwind CSS','Chrome MV3'];

export function AboutPage(): React.ReactElement {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-4 pt-6 pb-4 text-center border-b" style={{ borderColor:'var(--border-subtle)' }}>
        <motion.div initial={{ scale:0.8, opacity:0 }} animate={{ scale:1, opacity:1 }}
          transition={{ type:'spring', stiffness:300, damping:20 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-3"
          style={{ background:'linear-gradient(135deg,var(--wa-green),var(--wa-teal))', boxShadow:'var(--shadow-glow)' }}>
          <span className="text-3xl">💬</span>
        </motion.div>
        <motion.h1 initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
          className="text-base font-bold gradient-text">WA Status Save</motion.h1>
        <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.15 }}
          className="text-xs mt-1" style={{ color:'var(--text-muted)' }}>Version 1.0.0 · by Yasir</motion.p>
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2 }}
          className="flex items-center justify-center gap-1 mt-2">
          {Array.from({ length:5 }).map((_,i)=><Star key={i} size={12} className="fill-amber-400 text-amber-400"/>)}
          <span className="text-[11px] ml-1" style={{ color:'var(--text-muted)' }}>Production Grade</span>
        </motion.div>
      </div>

      <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2 }}
        className="px-4 py-4 text-xs text-center leading-relaxed" style={{ color:'var(--text-secondary)' }}>
        Download WhatsApp Web statuses — images and videos — with a single click.
        No sign-up, no ads, no tracking. Just clean, fast saving.
      </motion.p>

      <div className="px-4 pb-4 space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color:'var(--text-muted)' }}>Features</p>
        {FEATURES.map((f, i) => (
          <motion.div key={f.label} initial={{ opacity:0, x:-6 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.25+i*0.06 }}
            className="flex items-start gap-3 p-3 rounded-xl border"
            style={{ background:'var(--bg-elevated)', borderColor:'var(--border-subtle)' }}>
            <div className="flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0"
              style={{ background:'var(--bg-active)', color:'var(--wa-green)' }}>
              <f.icon size={14}/>
            </div>
            <div>
              <p className="text-xs font-semibold" style={{ color:'var(--text-primary)' }}>{f.label}</p>
              <p className="text-[11px]" style={{ color:'var(--text-muted)' }}>{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="px-4 pb-4">
        <p className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color:'var(--text-muted)' }}>Built With</p>
        <div className="flex flex-wrap gap-1.5">
          {STACK.map((t)=>(
            <span key={t} className="px-2 py-1 rounded-lg border text-[10px] font-semibold"
              style={{ background:'var(--bg-elevated)', borderColor:'var(--border-subtle)', color:'var(--text-secondary)' }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.4 }} className="px-4 pb-5 mt-auto text-center">
        <p className="text-[11px]" style={{ color:'var(--text-muted)' }}>
          Made with <Heart size={10} className="inline fill-red-400 text-red-400 mx-0.5"/> by Yasir
        </p>
        <p className="text-[10px] mt-1 opacity-50" style={{ color:'var(--text-muted)' }}>© 2024 WA Status Save · MIT License</p>
      </motion.div>
    </div>
  );
}
