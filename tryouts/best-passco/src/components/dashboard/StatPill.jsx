import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const toneClasses = {
  accent: 'text-[var(--lumi-dash-accent)]',
  warm: 'text-[var(--lumi-dash-warm)]',
  neutral: 'text-[var(--lumi-dash-text)]',
};

export default function StatPill({ icon: Icon, value, tone = 'neutral' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] px-4 py-2 text-sm font-semibold text-[var(--lumi-dash-text)] shadow-[var(--lumi-dash-shadow)] transition-colors duration-300"
    >
      <Icon className={cn('h-4 w-4', toneClasses[tone])} />
      <span className="tabular-nums tracking-[-0.02em]">{value}</span>
    </motion.div>
  );
}
